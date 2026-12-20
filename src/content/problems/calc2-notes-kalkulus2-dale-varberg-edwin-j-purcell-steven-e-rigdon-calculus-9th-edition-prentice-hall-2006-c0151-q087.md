---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q087
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 1
question_label: '1'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q087.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

Use $f'(x)=\lim_{h\to 0}[f(x+h)-f(x)]/h$ to find the derivative of each of the following.

- (a) $f(x)=3x^3$
- (b) $f(x)=2x^5+3x$
- (c) $f(x)=\dfrac{1}{3x}$
- (d) $f(x)=\dfrac{1}{3x^2+2}$
- (e) $f(x)=\sqrt{3x}$
- (f) $f(x)=\sin 3x$
- (g) $f(x)=\sqrt{x^2+5}$
- (h) $f(x)=\cos \pi x$

## Hint

Write the difference quotient $[f(x+h)-f(x)]/h$ and simplify it algebraically before letting $h\to 0$.

## Solution

In every part we form the difference quotient and simplify before taking the limit.

**(a)** $f(x)=3x^3$. Expand $(x+h)^3=x^3+3x^2h+3xh^2+h^3$:

$$\frac{3(x+h)^3-3x^3}{h}=\frac{3(3x^2h+3xh^2+h^3)}{h}=9x^2+9xh+3h^2\ \longrightarrow\ 9x^2 .$$

**(b)** $f(x)=2x^5+3x$. Use $(x+h)^5=x^5+5x^4h+10x^3h^2+\cdots$:

$$\frac{2(x+h)^5+3(x+h)-2x^5-3x}{h}=2(5x^4+10x^3h+\cdots)+3\ \longrightarrow\ 10x^4+3 .$$

**(c)** $f(x)=\dfrac{1}{3x}$:

$$\frac{1}{h}\left(\frac{1}{3(x+h)}-\frac{1}{3x}\right)=\frac{1}{3h}\cdot\frac{x-(x+h)}{x(x+h)}=\frac{-1}{3x(x+h)}\ \longrightarrow\ -\frac{1}{3x^2} .$$

**(d)** $f(x)=\dfrac{1}{3x^2+2}$:

$$\frac{1}{h}\left(\frac{1}{3(x+h)^2+2}-\frac{1}{3x^2+2}\right)=\frac{(3x^2+2)-(3(x+h)^2+2)}{h\,(3(x+h)^2+2)(3x^2+2)}=\frac{-6x-3h}{(3(x+h)^2+2)(3x^2+2)}\ \longrightarrow\ -\frac{6x}{(3x^2+2)^2} .$$

**(e)** $f(x)=\sqrt{3x}$. Rationalize the numerator:

$$\frac{\sqrt{3(x+h)}-\sqrt{3x}}{h}\cdot\frac{\sqrt{3(x+h)}+\sqrt{3x}}{\sqrt{3(x+h)}+\sqrt{3x}}=\frac{3(x+h)-3x}{h\left(\sqrt{3(x+h)}+\sqrt{3x}\right)}=\frac{3}{\sqrt{3(x+h)}+\sqrt{3x}}\ \longrightarrow\ \frac{3}{2\sqrt{3x}} .$$

**(f)** $f(x)=\sin 3x$. Use $\sin(A+B)=\sin A\cos B+\cos A\sin B$:

$$\frac{\sin(3x+3h)-\sin 3x}{h}=\sin 3x\cdot\frac{\cos 3h-1}{h}+\cos 3x\cdot\frac{\sin 3h}{h}\ \longrightarrow\ \sin 3x\cdot 0+3\cos 3x=3\cos 3x .$$

**(g)** $f(x)=\sqrt{x^2+5}$. Rationalize the numerator:

$$\frac{\sqrt{(x+h)^2+5}-\sqrt{x^2+5}}{h}\cdot\frac{\sqrt{(x+h)^2+5}+\sqrt{x^2+5}}{\sqrt{(x+h)^2+5}+\sqrt{x^2+5}}=\frac{2xh+h^2}{h\left(\sqrt{(x+h)^2+5}+\sqrt{x^2+5}\right)}$$

$$=\frac{2x+h}{\sqrt{(x+h)^2+5}+\sqrt{x^2+5}}\ \longrightarrow\ \frac{x}{\sqrt{x^2+5}} .$$

**(h)** $f(x)=\cos \pi x$. Use $\cos(A+B)=\cos A\cos B-\sin A\sin B$:

$$\frac{\cos(\pi x+\pi h)-\cos \pi x}{h}=\cos \pi x\cdot\frac{\cos \pi h-1}{h}-\pi\sin \pi x\cdot\frac{\sin \pi h}{\pi h}\ \longrightarrow\ \cos \pi x\cdot 0-\pi\sin \pi x=\ -\pi\sin \pi x .$$

In summary:
$$\boxed{\begin{aligned}(a)&\ 9x^2 & (b)&\ 10x^4+3 & (c)&\ -\frac{1}{3x^2} & (d)&\ -\frac{6x}{(3x^2+2)^2}\\ (e)&\ \frac{3}{2\sqrt{3x}} & (f)&\ 3\cos 3x & (g)&\ \frac{x}{\sqrt{x^2+5}} & (h)&\ -\pi\sin \pi x\end{aligned}}$$
