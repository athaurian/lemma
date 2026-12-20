---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q157"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.7, Problem Set 5.7"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps57"
question_number: 22
question_label: "22"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q157.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 330)"
rubric_files: []
has_diagram: false
---

## Problem

Without doing any integration, find the median of the random variable that has PDF $f(x) = \frac{15}{512}x^2(4 - x)^2$, $0 \le x \le 4$. *Hint:* Use symmetry.

## Hint

Check that $f(4 - x) = f(x)$, so the density is symmetric about 2. For a symmetric continuous distribution the median is the center of symmetry.

## Solution

Replace $x$ by $4 - x$:
$$f(4 - x) = \frac{15}{512}(4 - x)^2\bigl(4 - (4 - x)\bigr)^2 = \frac{15}{512}(4 - x)^2x^2 = f(x).$$
So the density on $[0, 4]$ is symmetric about the midpoint 2. The area to the left of 2 equals the area to the right of 2, which means
$$P(X \le 2) = \frac{1}{2}.$$
Therefore 2 is the median.

$$\boxed{2}$$
