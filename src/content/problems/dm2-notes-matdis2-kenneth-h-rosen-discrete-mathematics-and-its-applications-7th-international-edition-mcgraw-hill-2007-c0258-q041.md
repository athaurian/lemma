---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q041"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.1 Exercises (Divisibility and Modular Arithmetic)"
paper_slug: "rosen-dm-7e-s4.1"
question_number: 41
question_label: "41"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 266)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

41. Show that if $a$, $b$, $k$, and $m$ are integers such that $k \ge 1$, $m \ge 2$, and $a \equiv b \pmod m$, then $a^k \equiv b^k \pmod m$.

## Hint

Factor $a^k - b^k = (a - b)(a^{k-1} + a^{k-2}b + \cdots + b^{k-1})$, or induct on $k$ using the product rule for congruences.

## Solution

Since $a \equiv b \pmod m$, we have $m \mid (a - b)$. The identity
$$a^k - b^k = (a - b)(a^{k-1} + a^{k-2}b + \cdots + ab^{k-2} + b^{k-1})$$
exhibits $a^k - b^k$ as an integer multiple of $a - b$, hence of $m$. Therefore $a^k \equiv b^k \pmod m$.
