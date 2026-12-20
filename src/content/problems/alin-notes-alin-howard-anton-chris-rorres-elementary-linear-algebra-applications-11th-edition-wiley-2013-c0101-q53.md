---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q53"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 10
question_label: "10"
language: "en"
topics:
  - "linear-systems"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q53.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files: []
has_diagram: false
---

## Problem

For which value(s) of $a$ does the following system have zero solutions? One solution? Infinitely many solutions?

$$\begin{aligned} x_1 + x_2 + x_3 &= 4 \\ x_3 &= 2 \\ (a^2 - 4)x_3 &= a - 2 \end{aligned}$$

## Hint

Substitute $x_3 = 2$ into the third equation and solve for $a$. Compare the resulting cases with what the first two equations leave free.

## Solution

Substituting $x_3 = 2$ into the third equation gives

$$2(a^2 - 4) = a - 2 \quad \Longleftrightarrow \quad 2a^2 - a - 6 = 0 \quad \Longleftrightarrow \quad (2a + 3)(a - 2) = 0,$$

so the third equation is satisfied exactly when $a = 2$ or $a = -\frac{3}{2}$.

- If $a = 2$ or $a = -\frac{3}{2}$, the third equation is $0 = 0$, and the first two equations read $x_3 = 2$ and $x_1 + x_2 = 2$. With $x_1 = 2 - x_2$, the solutions form a one-parameter family, so there are infinitely many.
- For every other $a$, the third equation contradicts $x_3 = 2$: if $a^2 \ne 4$ it forces $x_3 = (a - 2)/(a^2 - 4) = 1/(a + 2) \ne 2$, and if $a = -2$ it reads $0 = -4$. So there is no solution.

There is never exactly one solution, because $x_1 + x_2 = 2$ always leaves a free variable.
