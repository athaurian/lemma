---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q129"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 29
question_label: "7.3 Exercise 29"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q129.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Find
$$\int_{-\pi}^{\pi} \cos mx \cos nx \, dx, \quad m \ne n, \ m,n \text{ integers}.$$

## Hint

Use $\cos mx\cos nx = \dfrac{\cos(m+n)x+\cos(m-n)x}{2}$, recalling that $m+n$ and $m-n$ are nonzero integers.

## Solution

By the product-to-sum identity,

$$\int_{-\pi}^{\pi}\cos mx\cos nx\,dx = \frac{1}{2}\int_{-\pi}^{\pi}\left[\cos(m+n)x+\cos(m-n)x\right]dx.$$

Since $m \ne n$ and $m,n$ are integers, $m+n$ and $m-n$ are nonzero integers, and

$$\int_{-\pi}^{\pi}\cos kx\,dx = \left[\frac{\sin kx}{k}\right]_{-\pi}^{\pi} = \frac{\sin k\pi-\sin(-k\pi)}{k} = 0.$$

$$\boxed{\int_{-\pi}^{\pi} \cos mx \cos nx \, dx = 0, \quad m \ne n}$$
