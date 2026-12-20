---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q46"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 1.2 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-ex12"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0001-q46.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 37 / book p. 23)"
rubric_files: []
has_diagram: false
---

## Problem

Solve the given linear system by any method.

$$\begin{aligned} v + 3w - 2x &= 0 \\ 2u + v - 4w + 3x &= 0 \\ 2u + 3v + 2w - x &= 0 \\ -4u - 3v + 5w - 4x &= 0 \end{aligned}$$

## Hint

Use the first equation to eliminate $v$, then compare the remaining equations: they may collapse into a single condition.

## Solution

From the first equation $v = 2x - 3w$. Substituting into the second:
$$2u + (2x - 3w) - 4w + 3x = 2u - 7w + 5x = 0.$$
The third gives $2u + 3(2x - 3w) + 2w - x = 2u - 7w + 5x = 0$, the same condition, and the fourth gives $-4u - 3(2x - 3w) + 5w - 4x = -4u + 14w - 10x = 0$, which is $-2$ times that condition. So only $2u - 7w + 5x = 0$ remains. With $w = s$ and $x = t$:
$$u = \frac{7s - 5t}{2}, \quad v = 2t - 3s, \quad w = s, \quad x = t.$$