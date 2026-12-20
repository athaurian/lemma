---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201-q212"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 3 Applications of the Derivative - Chapter 3 Review - Sample Test Problems"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0201"
question_number: 35
question_label: "Sample Test 35"
points: null
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 220)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

In Problems 31-36, sketch the graph of the given function $f$ in the region $(-\pi, \pi)$, unless otherwise indicated, labeling all extrema (local and global) and the inflection points and showing any asymptotes. Be sure to make use of $f'$ and $f''$.

$$f(x) = \sin x - \sin^2x$$

## Hint

Factor $f'(x) = \cos x(1 - 2\sin x)$ and $f''(x)$ via $4\sin^2x - \sin x - 2$.

## Solution

$f'(x) = \cos x(1 - 2\sin x) = 0 \Rightarrow x = \pm\frac\pi2, \frac\pi6, \frac{5\pi}6$, and
$$f(x) = \sin x - \sin^2x = \sin x(1 - \sin x).$$
Values:
- $f\left(-\frac\pi2\right) = -2$ (global minimum),
- $f\left(\frac\pi6\right) = f\left(\frac{5\pi}6\right) = \frac14$ (global maxima),
- $f\left(\frac\pi2\right) = 0$ (local minimum),
- $f(\pm\pi) = 0$.

$f''(x) = -\sin x - 2\cos 2x = 4\sin^2x - \sin x - 2 = 0$ gives $\sin x = \frac{1 \pm \sqrt{33}}{8}$, i.e. four inflection points in $(-\pi, \pi)$ (near $x = -2.51, -0.635, 1.002, 2.140$).
