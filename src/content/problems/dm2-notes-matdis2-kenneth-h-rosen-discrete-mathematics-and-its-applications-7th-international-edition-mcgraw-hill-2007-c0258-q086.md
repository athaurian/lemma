---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q086"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 39
question_label: "39"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 277)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

39. Show that the integer $m$ with one's complement representation $(a_{n-1} a_{n-2} \ldots a_1 a_0)$ can be found using the equation $m = -a_{n-1}(2^{n-1} - 1) + a_{n-2} 2^{n-2} + \cdots + a_1 \cdot 2 + a_0$.

## Hint

Split into the cases $a_{n-1} = 0$ and $a_{n-1} = 1$, and in the second case relate the lower bits to the complement of $|m|$.

## Solution

If $a_{n-1} = 0$, the formula gives $m = \sum_{i=0}^{n-2} a_i 2^i$, which is exactly the value of the nonnegative binary expansion.

If $a_{n-1} = 1$, the represented integer is $m = -(|m|)$, where the lower $n-1$ bits are the complement of the binary expansion of $|m|$. Hence
$$\sum_{i=0}^{n-2} a_i 2^i = (2^{n-1} - 1) - |m|,$$
and the formula gives
$$m = -(2^{n-1} - 1) + (2^{n-1} - 1) - |m| = -|m|,$$
as required.
