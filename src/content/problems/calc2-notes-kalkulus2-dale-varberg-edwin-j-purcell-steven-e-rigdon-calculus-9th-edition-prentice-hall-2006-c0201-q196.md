---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q196"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 19
question_label: "Sample Test 19"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q196.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 13-19, a function $f$ is given with domain $(-\infty, \infty)$. Indicate where $f$ is increasing and where it is concave down.

$$f(x) = x^3 - x^4$$

## Hint

Sign of $f'$ gives increasing; sign of $f''$ gives concavity.

## Solution

$f'(x) = 3x^2 - 4x^3 = x^2(3 - 4x) > 0$ for $x < \frac34$, so $f$ is increasing on $\left(-\infty, \frac34\right)$. $f''(x) = 6x - 12x^2 = 6x(1 - 2x) < 0$ for $x < 0$ or $x > \frac12$, so $f$ is concave down on $(-\infty, 0) \cup \left(\frac12, \infty\right)$.
