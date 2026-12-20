---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q129
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Chapter 2 Review: Sample Test Problems'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-ch2-sample
question_number: 43
question_label: '43'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 2
question_format: open
verification: computed-verified
verification_script: pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0151-q129.py
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 158 / book p. 149)
has_diagram: false
---

## Problem

Let $y=\sin(\pi x)+x^2$. If $x$ changes from 2 to 2.01, approximately how much does $y$ change?

## Hint

Use the differential $dy=y'(x)\,dx$ with $x=2$ and $dx=0.01$.

## Solution

The differential is

$$dy=(\pi\cos(\pi x)+2x)\,dx .$$

At $x=2$: $\pi\cos 2\pi+2(2)=\pi+4$. With $dx=0.01$:

$$\Delta y\approx dy=(\pi+4)(0.01)=\boxed{\frac{\pi+4}{100}\approx 0.0714}.$$
