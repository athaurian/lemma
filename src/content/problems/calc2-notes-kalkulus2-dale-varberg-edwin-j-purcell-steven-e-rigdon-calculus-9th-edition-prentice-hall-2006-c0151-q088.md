---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q088
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 2
question_label: '2'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q088.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

Use $g'(x)=\lim_{t\to x}\dfrac{g(t)-g(x)}{t-x}$ to find $g'(x)$ in each case.

- (a) $g(x)=2x^2$
- (b) $g(x)=x^3+x$
- (c) $g(x)=\dfrac{1}{x}$
- (d) $g(x)=\dfrac{1}{x^2+1}$
- (e) $g(x)=\sqrt{x}$
- (f) $g(x)=\sin \pi x$
- (g) $g(x)=\sqrt{x^3+C}$
- (h) $g(x)=\cos 2x$

## Hint

Factor $g(t)-g(x)$ by $t-x$ and cancel before letting $t\to x$. Depending on the part you may need difference of squares, cubes, a common denominator or a trig identity.

## Solution

In each part we simplify $\dfrac{g(t)-g(x)}{t-x}$ and then let $t\to x$.

**(a)** $\dfrac{2t^2-2x^2}{t-x}=\dfrac{2(t-x)(t+x)}{t-x}=2(t+x)\ \longrightarrow\ 4x$.

**(b)** $\dfrac{(t^3+x)-(x^3+x)}{t-x}=\dfrac{t^3-x^3}{t-x}+\dfrac{t-x}{t-x}=(t^2+tx+x^2)+1\ \longrightarrow\ 3x^2+1$.

**(c)** $\dfrac{1/t-1/x}{t-x}=\dfrac{x-t}{tx(t-x)}=\dfrac{-1}{tx}\ \longrightarrow\ -\dfrac{1}{x^2}$.

**(d)** $\dfrac{1/(t^2+1)-1/(x^2+1)}{t-x}=\dfrac{(x^2+1)-(t^2+1)}{(t^2+1)(x^2+1)(t-x)}=\dfrac{-(t+x)}{(t^2+1)(x^2+1)}\ \longrightarrow\ \dfrac{-2x}{(x^2+1)^2}$.

**(e)** $\dfrac{\sqrt{t}-\sqrt{x}}{t-x}\cdot\dfrac{\sqrt{t}+\sqrt{x}}{\sqrt{t}+\sqrt{x}}=\dfrac{t-x}{(t-x)(\sqrt{t}+\sqrt{x})}=\dfrac{1}{\sqrt{t}+\sqrt{x}}\ \longrightarrow\ \dfrac{1}{2\sqrt{x}}$.

**(f)** Using $\sin A-\sin B=2\cos\dfrac{A+B}{2}\sin\dfrac{A-B}{2}$:

$$\frac{\sin \pi t-\sin \pi x}{t-x}=\frac{2\cos\left(\frac{\pi(t+x)}{2}\right)\sin\left(\frac{\pi(t-x)}{2}\right)}{t-x}=\pi\cos\left(\frac{\pi(t+x)}{2}\right)\frac{\sin\left(\frac{\pi(t-x)}{2}\right)}{\frac{\pi(t-x)}{2}}\ \longrightarrow\ \pi\cos \pi x .$$

**(g)** $\dfrac{\sqrt{t^3+C}-\sqrt{x^3+C}}{t-x}\cdot\dfrac{\sqrt{t^3+C}+\sqrt{x^3+C}}{\sqrt{t^3+C}+\sqrt{x^3+C}}=\dfrac{t^2+tx+x^2}{\sqrt{t^3+C}+\sqrt{x^3+C}}\ \longrightarrow\ \dfrac{3x^2}{2\sqrt{x^3+C}}$.

**(h)** Using $\cos A-\cos B=-2\sin\dfrac{A+B}{2}\sin\dfrac{A-B}{2}$:

$$\frac{\cos 2t-\cos 2x}{t-x}=\frac{-2\sin(t+x)\sin(t-x)}{t-x}=-2\sin(t+x)\ \frac{\sin(t-x)}{t-x}\ \longrightarrow\ -2\sin 2x .$$

In summary:
$$\boxed{\begin{aligned}(a)&\ 4x & (b)&\ 3x^2+1 & (c)&\ -\frac{1}{x^2} & (d)&\ -\frac{2x}{(x^2+1)^2}\\ (e)&\ \frac{1}{2\sqrt{x}} & (f)&\ \pi\cos \pi x & (g)&\ \frac{3x^2}{2\sqrt{x^3+C}} & (h)&\ -2\sin 2x\end{aligned}}$$
