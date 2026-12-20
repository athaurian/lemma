---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q100"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 9 Infinite Series - Problem Set 9.9"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-ps99"
question_number: 60
question_label: "9.9 Exercise 60"
points: null
language: "en"
topics:
  - "sequences-and-series"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0501-q100.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 513)"
rubric_files: []
has_diagram: false
---

## Problem

Calculate $\cos 63^\circ$ by the method illustrated in Example 6. Choose $n$ large enough so that $|R_n|\le 0.0005$.

## Hint

Base the polynomial at $\pi/4$ and use $|R_n|\le\frac{h^{n+1}}{(n+1)!}$ with $h=63\pi/180-\pi/4=\frac{\pi}{10}$.

## Solution

Since $63^\circ=63\pi/180=7\pi/20$ and the base point is $\pi/4=5\pi/20$,

$$h=\frac{7\pi}{20}-\frac{5\pi}{20}=\frac{\pi}{10}\approx 0.3141593.$$

Because $|\cos^{(n+1)}(\xi)|\le 1$,

$$|R_n|\le\frac{h^{n+1}}{(n+1)!}.$$

For $n=2$ this is $\frac{h^3}{6}\approx 0.005168>0.0005$, while for $n=3$ it is $\frac{h^4}{24}\approx 0.000406\le 0.0005$. Hence $n=3$ suffices.

At $\pi/4$ the derivatives of $\cos$ are $\frac{\sqrt{2}}{2},-\frac{\sqrt{2}}{2},-\frac{\sqrt{2}}{2},\frac{\sqrt{2}}{2}$, so

$$P_3=\frac{\sqrt{2}}{2}\left(1-h-\frac{h^2}{2}+\frac{h^3}{6}\right)\approx 0.7071068\left(1-0.3141593-0.0493480+0.0051677\right)\approx 0.453722.$$

Thus $\cos 63^\circ\approx 0.453722$ (the true value is $0.453990$), with error well below $0.0005$.
