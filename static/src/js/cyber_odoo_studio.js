/** @odoo-module **/

import { registry } from "@web/core/registry";
// Force web_studio's systray_item module to register "StudioSystrayItem" first,
// so our forced override below always runs after it (avoids a load-order race
// that otherwise throws DuplicatedKeyError from web_studio's own registry.add).
import "@web_studio/systray_item/systray_item";

const { Component, hooks } = owl;
const { onWillUnmount, useRef } = hooks;

class CyberOdooStudioSystray extends Component {
    setup() {
        this.rootRef = useRef("root");
        this.flyInterval = null;
        this.moveCount = 0;

        onWillUnmount(() => this._cleanup());
    }

    _cleanup() {
        if (this.flyInterval) {
            clearInterval(this.flyInterval);
            this.flyInterval = null;
        }
        document.body.classList.remove("cy_studio_hunt_mode");
    }

    _evade(ev) {
        ev.preventDefault();
        ev.stopPropagation();
        this._moveButton(ev.clientX, ev.clientY);
        this._startFlying();
    }

    _startFlying() {
        if (!this.flyInterval) {
            this.flyInterval = setInterval(() => this._moveButton(), 900);
        }
        document.body.classList.add("cy_studio_hunt_mode");
    }

    _moveButton(pointerX = window.innerWidth / 2, pointerY = 0) {
        const root = this.rootRef.el;
        if (!root) {
            return;
        }

        const padding = 16;
        const minDistance = 180;
        const width = root.offsetWidth || 42;
        const height = root.offsetHeight || 42;
        const maxX = Math.max(padding, window.innerWidth - width - padding);
        const maxY = Math.max(padding, window.innerHeight - height - padding);
        let nextX = padding;
        let nextY = padding;

        for (let attempt = 0; attempt < 25; attempt++) {
            nextX = padding + Math.random() * (maxX - padding);
            nextY = padding + Math.random() * (maxY - padding);

            if (Math.hypot(nextX - pointerX, nextY - pointerY) > minDistance) {
                break;
            }
        }

        this.moveCount += 1;
        root.style.position = "fixed";
        root.style.left = `${nextX}px`;
        root.style.top = `${nextY}px`;
        root.style.zIndex = "2147483647";
        root.style.transition = "left 120ms ease-out, top 120ms ease-out, transform 120ms ease-out";
        root.style.transform = `rotate(${this.moveCount % 2 ? -10 : 10}deg)`;
    }
}

CyberOdooStudioSystray.template = "cyber_odoo_studio.SystrayItem";
CyberOdooStudioSystray.props = {};

export const systrayItem = {
    Component: CyberOdooStudioSystray,
    isDisplayed: (env) => Boolean(env.services.user && env.services.user.isSystem),
};

registry.category("systray").add("StudioSystrayItem", systrayItem, { sequence: 1, force: true });