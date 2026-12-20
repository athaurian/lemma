---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q089
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 3
question_label: '3'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q089.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

The given limit is a derivative, but of what function $f$ and at what point?

- (a) $\displaystyle\lim_{h\to 0}\frac{3(1+h)-3}{h}$
- (b) $\displaystyle\lim_{h\to 0}\frac{4(2+h)^3-4(2)^3}{h}$
- (c) $\displaystyle\lim_{\Delta x\to 0}\frac{\sqrt{(1+\Delta x)^3}-1}{\Delta x}$
- (d) $\displaystyle\lim_{\Delta x\to 0}\frac{\sin(\pi+\Delta x)}{\Delta x}$
- (e) $\displaystyle\lim_{t\to x}\frac{4/t-4/x}{t-x}$
- (f) $\displaystyle\lim_{t\to x}\frac{\sin 3x-\sin 3t}{t-x}$
- (g) $\displaystyle\lim_{h\to 0}\frac{\tan(\pi/4+h)-1}{h}$
- (h) $\displaystyle\lim_{h\to 0}\left(\frac{1}{\sqrt{5+h}}-\frac{1}{\sqrt{5}}\right)\frac{1}{h}$

## Hint

Match each limit to the pattern $f'(a)=\lim_{h\to0}\dfrac{f(a+h)-f(a)}{h}$ (or $f'(a)=\lim_{t\to a}\dfrac{f(t)-f(a)}{t-a}$). The number that is added to the variable is $a$, and the constant being subtracted is $f(a)$.

## Solution

Each limit has the form $f'(a)=\lim_{h\to 0}\dfrac{f(a+h)-f(a)}{h}$. Identify $a$ from the shifted argument and $f$ from the outside operations.

**(a)** $a=1$, $f(x)=3x$ (since $f(1)=3$). The value is $f'(1)=3$.

**(b)** $a=2$, $f(x)=4x^3$ (since $f(2)=4\cdot 2^3$). The value is $f'(2)=12\cdot 2^2=48$.

**(c)** $a=1$, $f(x)=\sqrt{x^3}=x^{3/2}$ (since $f(1)=1$). The value is $f'(1)=\tfrac{3}{2}$.

**(d)** $a=\pi$, $f(x)=\sin x$: because $\sin \pi=0$, the numerator is $\sin(\pi+\Delta x)-\sin \pi$. The value is $f'(\pi)=\cos \pi=-1$.

**(e)** $a=x$, $f(u)=\dfrac{4}{u}$. The value is $f'(x)=-\dfrac{4}{x^2}$.

**(f)** The numerator is written in reverse order, so

$$\lim_{t\to x}\frac{\sin 3x-\sin 3t}{t-x}=-\lim_{t\to x}\frac{\sin 3t-\sin 3x}{t-x}.$$

Thus it is the derivative of $f(u)=-\sin 3u$ at $u=x$ (equivalently, the negative of the derivative of $\sin 3u$ there). The value is $-3\cos 3x$.

**(g)** $a=\pi/4$, $f(x)=\tan x$ (since $\tan(\pi/4)=1$). The value is $\sec^2(\pi/4)=2$.

**(h)** $a=5$, $f(x)=\dfrac{1}{\sqrt{x}}$. The value is $f'(5)=-\dfrac{1}{2\cdot 5^{3/2}}=-\dfrac{1}{10\sqrt{5}}$.

Summary of the values: (a) $3$, (b) $48$, (c) $\dfrac{3}{2}$, (d) $-1$, (e) $-\dfrac{4}{x^2}$, (f) $-3\cos 3x$, (g) $2$, (h) $-\dfrac{1}{10\sqrt{5}}$.
