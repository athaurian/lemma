---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q202"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 7 Techniques of Integration - Problem Set 7.4"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 2
question_label: "7.4 Exercise 2"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q202.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 412)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 1-16, perform the indicated integrations.

$$\int x\sqrt[3]{x+\pi}\,dx$$

## Hint

Substitute $u = x+\pi$, so that $x = u-\pi$.

## Solution

Let $u = x+\pi$. Then $x = u-\pi$ and $dx = du$, so

$$\int x\sqrt[3]{x+\pi}\,dx = \int (u-\pi)u^{1/3}\,du = \int\left(u^{4/3}-\pi u^{1/3}\right)du = \frac{3}{7}u^{7/3}-\frac{3\pi}{4}u^{4/3}+C.$$

Factor out $u^{4/3}$:

$$u^{4/3}\left(\frac{3}{7}u-\frac{3\pi}{4}\right) = \frac{3}{28}u^{4/3}(4u-7\pi).$$

Back-substitute $u = x+\pi$, using $4u-7\pi = 4x+4\pi-7\pi = 4x-3\pi$:

$$\boxed{\int x\sqrt[3]{x+\pi}\,dx = \frac{3}{28}(4x-3\pi)(x+\pi)^{4/3}+C}.$$
