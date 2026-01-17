import React, { useEffect, useRef } from 'react';
import p5 from 'p5';
import { useTodoStore } from '../store/useTodoStore';

export const BackgroundEffect: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { lastCompletedId, resetEffectTrigger } = useTodoStore();
    const p5InstanceRef = useRef<p5 | null>(null);

    useEffect(() => {
        if (lastCompletedId && p5InstanceRef.current) {
            (p5InstanceRef.current as any).spawnConfetti();
            resetEffectTrigger();
        }
    }, [lastCompletedId, resetEffectTrigger]);

    useEffect(() => {
        if (!containerRef.current) return;

        const sketch = (p: p5) => {
            let particles: Confetti[] = [];
            const colors = ['#8B5CF6', '#D946EF', '#6366F1', '#14B8A6', '#F43F5E', '#FFFFFF'];

            class Confetti {
                pos: p5.Vector;
                vel: p5.Vector;
                acc: p5.Vector;
                angle: number;
                w: number;
                h: number;
                color: p5.Color;
                spin: number;
                life: number;

                constructor(x: number, y: number) {
                    this.pos = p.createVector(x, y);
                    // 初始爆炸速度
                    this.vel = p5.Vector.random2D();
                    this.vel.mult(p.random(5, 12));
                    this.vel.y -= 4; // 向上偏移

                    this.acc = p.createVector(0, 0.15); // 重力

                    this.w = p.random(6, 12);
                    this.h = p.random(6, 12);
                    this.angle = p.random(p.TWO_PI);
                    this.spin = p.random(-0.15, 0.15);
                    this.color = p.color(p.random(colors));
                    this.life = 255;
                }

                update() {
                    this.vel.add(this.acc);
                    this.vel.mult(0.99); // 空氣阻力
                    this.pos.add(this.vel);
                    this.angle += this.spin;
                    if (this.pos.y > p.height * 0.8) {
                        this.life -= 2; // 接近底部時淡出
                    }
                }

                draw() {
                    p.push();
                    p.translate(this.pos.x, this.pos.y);
                    p.rotate(this.angle);
                    p.noStroke();
                    // 根據生命值增加透明度
                    let c = this.color;
                    c.setAlpha(this.life);
                    p.fill(c);
                    p.rectMode(p.CENTER);
                    p.rect(0, 0, this.w, this.h);
                    p.pop();
                }

                isDead() {
                    return this.pos.y > p.height + 50 || this.life <= 0;
                }
            }

            p.setup = () => {
                p.createCanvas(window.innerWidth, window.innerHeight);
                p.frameRate(60);
            };

            p.draw = () => {
                p.clear();

                for (let i = particles.length - 1; i >= 0; i--) {
                    let prt = particles[i];
                    prt.update();
                    prt.draw();
                    if (prt.isDead()) {
                        particles.splice(i, 1);
                    }
                }
            };

            p.windowResized = () => {
                p.resizeCanvas(window.innerWidth, window.innerHeight);
            };

            (p as any).spawnConfetti = () => {
                const cx = p.width / 2;
                const cy = p.height / 2;
                for (let i = 0; i < 60; i++) {
                    particles.push(new Confetti(cx, cy));
                }
            };
        };

        const p5i = new p5(sketch, containerRef.current);
        p5InstanceRef.current = p5i;

        return () => {
            p5i.remove();
        };
    }, []);

    return <div ref={containerRef} className="fixed inset-0 pointer-events-none z-50 overflow-hidden" />;
};
