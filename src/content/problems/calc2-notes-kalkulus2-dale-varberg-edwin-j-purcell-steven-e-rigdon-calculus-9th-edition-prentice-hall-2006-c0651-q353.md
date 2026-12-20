---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q353"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 13 Multiple Integrals - Problem Set 13.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-ps133"
question_number: 353
question_label: "13.3 Exercise 8"
points: null
language: "en"
topics:
  - "multiple-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0651-q353.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 698)"
rubric_files: []
has_diagram: false
---

## Problem

In Problems 1-14, evaluate the iterated integrals.

8. $\displaystyle\int_{0}^{\pi/4}\int_{\sqrt{2}}^{\sqrt{2}\cos\theta}r\,dr\,d\theta$

## Hint

The upper limit is below the lower one for $\theta>0$, so the answer is negative.

## Solution

$$\int_{0}^{\pi/4}\int_{\sqrt{2}}^{\sqrt{2}\cos\theta}r\,dr\,d\theta=\frac{1}{2}\int_{0}^{\pi/4}\left(2\cos^{2}\theta-2\right)d\theta=\int_{0}^{\pi/4}(-\sin^{2}\theta)\,d\theta.$$
With $\sin^{2}\theta=\frac{1-\cos 2\theta}{2}$,
$$=-\left[\frac{\theta}{2}-\frac{\sin 2\theta}{4}\right]_{0}^{\pi/4}=-\left(\frac{\pi}{8}-\frac{1}{4}\right)=\frac{1}{4}-\frac{\pi}{8}.$$
