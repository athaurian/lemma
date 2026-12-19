---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q092"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.2 Exercises (Integer Representations and Algorithms)"
paper_slug: "rosen-dm-7e-s4.2"
question_number: 45
question_label: "45"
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

45. Show that the integer $m$ with two's complement representation $(a_{n-1} a_{n-2} \ldots a_1 a_0)$ can be found using the equation $m = -a_{n-1} \cdot 2^{n-1} + a_{n-2} 2^{n-2} + \cdots + a_1 \cdot 2 + a_0$.

## Hint

The unsigned value of the bit string is $a_{n-1}2^{n-1} + R$, where $R$ is the value of the lower bits.

## Solution

Let $R = \sum_{i=0}^{n-2} a_i 2^i$. The formula reads $m = R - a_{n-1}2^{n-1}$.

If $a_{n-1} = 0$, then $m = R$, the ordinary binary value, which is correct.

If $a_{n-1} = 1$, the represented integer is negative, say $m = -|m|$, and its encoding is the $n$-bit expansion of $2^n - |m| = 2^{n-1} + (2^{n-1} - |m|)$. Hence $R = 2^{n-1} - |m|$ and the formula gives $m = R - 2^{n-1} = -|m|$, as required.
