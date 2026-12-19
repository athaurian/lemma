---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q018"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 18
question_label: "18"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 265)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

18. Show that if $a$ is an integer and $d$ is an integer greater than 1, then the quotient and remainder obtained when $a$ is divided by $d$ are $\lfloor a/d \rfloor$ and $a - d\lfloor a/d \rfloor$, respectively.

## Hint

Check the two conditions of the division algorithm: $a = dq + r$ and $0 \le r < d$, then quote uniqueness.

## Solution

Let $q = \lfloor a/d \rfloor$ and $r = a - dq$, so $a = dq + r$ by construction. The defining inequalities of the floor give
$$q \le \frac{a}{d} < q + 1.$$
Multiplying by $d > 0$ yields $dq \le a < dq + d$, that is, $0 \le a - dq < d$, or $0 \le r < d$. Since the division algorithm guarantees a unique pair $(q, r)$ with these properties, the quotient is $\lfloor a/d \rfloor$ and the remainder is $a - d\lfloor a/d \rfloor$.
