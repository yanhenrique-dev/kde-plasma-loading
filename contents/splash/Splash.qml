/*
    SPDX-FileCopyrightText: 2026 Yan Henridev
    SPDX-License-Identifier: MIT
*/

import QtQuick

Rectangle {
    id: root
    color: "black"

    property int stage
    // Current frame (1-based). 100 quadros a 40 fps = ciclo de 2,5 s em loop.
    property int frame: 1
    readonly property int frameCount: 100

    onStageChanged: {
        if (stage == 2) {
            introAnimation.running = true;
        } else if (stage == 5) {
            introAnimation.target = content;
            introAnimation.from = 1;
            introAnimation.to = 0;
            introAnimation.running = true;
        }
    }

    Timer {
        interval: 25
        running: true
        repeat: true
        onTriggered: root.frame = root.frame % root.frameCount + 1
    }

    Item {
        id: content
        anchors.fill: parent
        opacity: 0

        Image {
            id: logo
            anchors.centerIn: parent
            width: Math.min(parent.width, parent.height) * 0.55
            height: width
            fillMode: Image.PreserveAspectFit
            smooth: true
            sourceSize.width: 400
            sourceSize.height: 400
            source: "images/frames/frame-" + ("00" + root.frame).slice(-3) + ".png"
        }
    }

    OpacityAnimator {
        id: introAnimation
        running: false
        target: content
        from: 0
        to: 1
        duration: 800
        easing.type: Easing.InOutQuad
    }
}
