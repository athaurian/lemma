---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q019"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 19
question_label: "19"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q019.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

19. Find a formula for the integer with smallest absolute value that is congruent to an integer $a$ modulo $m$, where $m$ is a positive integer.

## Hint

Start from the standard remainder $r = a \bmod m$ with $0 \le r < m$. The representative you want is either $r$ or $r - m$.

## Solution

Let $r = a \bmod m$, so $0 \le r < m$ and $r \equiv a \pmod m$. The only other representative in an interval of length $m$ is $r - m$, and $|r - m| = m - r$. Hence the integer of smallest absolute value congruent to $a$ modulo $m$ is
$$\begin{cases} r & \text{if } r \le m/2, \\ r - m & \text{if } r > m/2, \end{cases}$$
with ties at $m/2$ (when $m$ is even) resolved in favor of the nonnegative value $m/2$. Equivalently, it is
$$a - m\left\lfloor \frac{a}{m} + \frac{1}{2} \right\rfloor$$
when ties are resolved in favor of the negative value.
