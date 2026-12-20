---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q105"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 5
question_label: "7.3 Exercise 5"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q105.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 408)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-25, perform the indicated integrations.

$$\int_{0}^{\pi/2} \cos^{5} u \, du$$

## Hint

The power of cosine is odd. Reserve one $\cos u$ and convert the rest to sines.

## Solution

Write $\cos^{5}u = (1-\sin^{2}u)^{2}\cos u$ and put $s = \sin u$, $ds = \cos u\,du$. The limits become $s = 0$ to $s = 1$:

$$\int_{0}^{\pi/2}\cos^{5}u\,du = \int_{0}^{1}(1-s^{2})^{2}\,ds = \int_{0}^{1}(1-2s^{2}+s^{4})\,ds = \left[s-\frac{2s^{3}}{3}+\frac{s^{5}}{5}\right]_{0}^{1}.$$

$$\boxed{\int_{0}^{\pi/2}\cos^{5}u\,du = 1-\frac{2}{3}+\frac{1}{5} = \frac{8}{15}}$$
