/*
    SPDX-FileCopyrightText: 2026 Yan Henridev
    SPDX-License-Identifier: MIT
*/

pragma ComponentBehavior: Bound

import QtQuick
import QtQuick.Shapes
import org.kde.kirigami as Kirigami

Rectangle {
    id: root
    color: "black"

    // Estágio do KSplash atribuído pelo ksplashqml:
    // 1 = inicial, 2..4 = sessão subindo, 5 = janela/desktop prontos, 6 = encerra.
    property int stage

    // Logo "Cadê Plasma" desenhado em vetor (viewBox 1525 × 1467): três círculos
    // e um chevron animados nativamente em QML. Ciclo de 2,4 s, sem PNGs.
    readonly property bool motionEnabled: Kirigami.Units.longDuration > 1
    readonly property int cycleDuration: 2400
    readonly property real viewWidth: 1525
    readonly property real viewHeight: 1467
    readonly property color logoColor: "#f5f6f7"
    readonly property real logoSize: Kirigami.Units.gridUnit * 16

    // Fase do ciclo (0..1), avançada de forma sincronizada aos quadros da tela.
    property real phase: 0

    NumberAnimation on phase {
        running: root.motionEnabled
        loops: Animation.Infinite
        from: 0
        to: 1
        duration: root.cycleDuration
    }

    Item {
        id: logoLayer
        anchors.centerIn: parent
        width: root.logoSize
        height: root.logoSize * root.viewHeight / root.viewWidth
        opacity: 0

        Behavior on opacity {
            NumberAnimation {
                duration: Kirigami.Units.veryLongDuration * 2
                easing.type: Easing.InOutQuad
            }
        }

        Item {
            id: artboard
            width: root.viewWidth
            height: root.viewHeight
            scale: logoLayer.width / root.viewWidth
            transformOrigin: Item.TopLeft

            LogoDot { dotIndex: 0; cx: 586.5; cy: 1231.5; baseRadius: 175.5 }
            LogoDot { dotIndex: 1; cx: 191.5; cy: 659.5; baseRadius: 131.5 }
            LogoDot { dotIndex: 2; cx: 411; cy: 148; baseRadius: 88 }

            Shape {
                x: root.chevronOffset(root.phase)
                width: root.viewWidth
                height: root.viewHeight
                antialiasing: true

                ShapePath {
                    fillColor: root.logoColor
                    strokeColor: "transparent"
                    strokeWidth: 0
                    PathSvg { path: "M 1026 88 L 1465 528 L 1026 967 L 850 791 L 1114 528 L 850 264 Z" }
                }
            }
        }
    }

    onStageChanged: {
        if (stage >= 5) {
            logoLayer.opacity = 0;
        } else if (stage >= 2) {
            logoLayer.opacity = 1;
        }
    }

    component LogoDot: Rectangle {
        id: dot
        property int dotIndex: 0
        property real cx: 0
        property real cy: 0
        property real baseRadius: 1

        readonly property var placement: root.dotPlacement(dotIndex, root.phase)

        width: baseRadius * 2
        height: width
        radius: baseRadius
        color: root.logoColor
        antialiasing: true
        transformOrigin: Item.Center
        x: cx - baseRadius + placement.dx
        y: cy - baseRadius + placement.dy
        scale: placement.scale
    }

    // --- Keyframes da animação original (tempos normalizados no ciclo de 2,4 s) ---

    readonly property real targetX: 947
    readonly property real targetY: 528
    readonly property var dotDefinitions: [
        { cx: 586.5, cy: 1231.5, delay: 0 },
        { cx: 191.5, cy: 659.5, delay: 250 / 2400 },
        { cx: 411, cy: 148, delay: 500 / 2400 }
    ]
    readonly property var dotTimes: [0, 0.1, 0.5, 0.6, 0.62, 1]
    readonly property var dotScales: [1, 1.12, 0.3, 0, 0, 1]
    readonly property var chevronTimes: [0, 0.48, 0.52, 0.58, 0.625, 0.68, 0.73, 0.8, 1]
    readonly property var chevronValues: [0, 0, 22, 0, 22, 0, 22, 0, 0]

    readonly property var easeOutCurve: bezierEasing(0, 0, 0.58, 1)
    readonly property var easeInCurve: bezierEasing(0.42, 0, 1, 1)
    readonly property var easeBackCurve: bezierEasing(0.34, 1.56, 0.64, 1)
    readonly property var dotEasings: [easeOutCurve, easeInCurve, linear, linear, easeBackCurve]
    readonly property var chevronEasings: [easeOutCurve, easeOutCurve, easeOutCurve, easeOutCurve,
                                           easeOutCurve, easeOutCurve, easeOutCurve, easeOutCurve]

    function linear(t) {
        return t;
    }

    function bezierEasing(x1, y1, x2, y2) {
        const cx = 3 * x1;
        const bx = 3 * (x2 - x1) - cx;
        const ax = 1 - cx - bx;
        const cy = 3 * y1;
        const by = 3 * (y2 - y1) - cy;
        const ay = 1 - cy - by;

        function sampleX(t) {
            return ((ax * t + bx) * t + cx) * t;
        }
        function sampleY(t) {
            return ((ay * t + by) * t + cy) * t;
        }
        function sampleDerivativeX(t) {
            return (3 * ax * t + 2 * bx) * t + cx;
        }

        return function(x) {
            if (x <= 0) {
                return 0;
            }
            if (x >= 1) {
                return 1;
            }
            let t = x;
            for (let i = 0; i < 8; ++i) {
                const diff = sampleX(t) - x;
                if (Math.abs(diff) < 1e-6) {
                    return sampleY(t);
                }
                const slope = sampleDerivativeX(t);
                if (Math.abs(slope) < 1e-6) {
                    break;
                }
                t -= diff / slope;
                if (t < 0) {
                    t = 0;
                } else if (t > 1) {
                    t = 1;
                }
            }
            let lo = 0;
            let hi = 1;
            for (let j = 0; j < 24; ++j) {
                const mid = (lo + hi) / 2;
                if (sampleX(mid) < x) {
                    lo = mid;
                } else {
                    hi = mid;
                }
            }
            return sampleY((lo + hi) / 2);
        };
    }

    function sampleKeyframes(progress, times, values, easings) {
        const t = Math.max(0, Math.min(1, progress));
        let k = times.length - 2;
        while (k > 0 && t < times[k]) {
            --k;
        }
        const span = times[k + 1] - times[k];
        const u = span > 0 ? (t - times[k]) / span : 1;
        const eased = easings[k](Math.max(0, Math.min(1, u)));
        return values[k] + (values[k + 1] - values[k]) * eased;
    }

    function dotPlacement(index, progress) {
        if (!motionEnabled) {
            return { dx: 0, dy: 0, scale: 1 };
        }
        const dot = dotDefinitions[index];
        let t = progress - dot.delay;
        t = t - Math.floor(t);
        const dx = targetX - dot.cx;
        const dy = targetY - dot.cy;
        const xs = [0, -dx * 0.05, dx, dx, 0, 0];
        const ys = [0, -dy * 0.05, dy, dy, 0, 0];
        return {
            dx: sampleKeyframes(t, dotTimes, xs, dotEasings),
            dy: sampleKeyframes(t, dotTimes, ys, dotEasings),
            scale: sampleKeyframes(t, dotTimes, dotScales, dotEasings)
        };
    }

    function chevronOffset(progress) {
        if (!motionEnabled) {
            return 0;
        }
        return sampleKeyframes(progress, chevronTimes, chevronValues, chevronEasings);
    }
}
