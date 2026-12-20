---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q090
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 4
question_label: '4'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 157 / book p. 148)
has_diagram: false
---

## Problem

Use the sketch of $s=f(t)$ in Figure 1 to approximate each of the following.

- (a) $f'(2)$
- (b) $f'(6)$
- (c) $v_{\text{avg}}$ on $[3,7]$
- (d) $\dfrac{d}{dt}f(t^2)$ at $t=2$
- (e) $\dfrac{d}{dt}[f^2(t)]$ at $t=2$
- (f) $\dfrac{d}{dt}(f(f(t)))$ at $t=2$

## Hint

Read values and slopes off the graph: $f'(a)$ is the slope of the curve at $t=a$, $v_{\text{avg}}$ on $[a,b]$ is $\dfrac{f(b)-f(a)}{b-a}$, and the other parts combine this with the chain rule. Figure 1 is on the cited page of the source PDF.

## Solution

Figure 1 plots $s=f(t)$ on a grid with unit spacing on both axes. Reading the sketch (values are approximate, to the nearest half unit):

- $f(2)\approx 2$, at $t=2$ the curve is descending with slope about $-1$, so (a) $f'(2)\approx -1$.
- At $t=6$ the curve is rising with slope about $\tfrac{3}{2}$, so (b) $f'(6)\approx \tfrac{3}{2}$.
- $f(3)\approx \tfrac{3}{2}$ and $f(7)\approx 6$, so (c) $v_{\text{avg}}=\dfrac{f(7)-f(3)}{7-3}\approx\dfrac{6-1.5}{4}\approx 1$.

For (d)-(f) use the chain rule, with $f(2)\approx 2$ and $f'(4)\approx \tfrac{2}{3}$:

**(d)** $\dfrac{d}{dt}f(t^2)=2t\,f'(t^2)$, so at $t=2$: $4f'(4)\approx 4\cdot\tfrac{2}{3}\approx 3$.

**(e)** $\dfrac{d}{dt}[f^2(t)]=2f(t)f'(t)$, so at $t=2$: $2\cdot 2\cdot(-1)\approx -4$.

**(f)** $\dfrac{d}{dt}f(f(t))=f'(f(t))\,f'(t)$, so at $t=2$: $f'(2)\cdot f'(2)\approx (-1)(-1)=1$.

Because the data come from a hand-drawn sketch, answers may reasonably differ by about half a unit. The method is what matters.
