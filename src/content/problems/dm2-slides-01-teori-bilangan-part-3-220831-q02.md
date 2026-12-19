---
id: "dm2-slides-01-teori-bilangan-part-3-220831-q02"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 3)"
paper_slug: "dm2-slides-01-teori-bilangan-part-3-220831"
question_number: 2
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-3-220831-q02.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 3) 220831.pdf (p. 10)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Lecture slide worked example. The deck prints no academic year, term, or point weights. The file name carries the date code 220831."
---

## Problem

Carilah (jika ada) invers dari 4 modulo 8.

## Hint

An inverse would be a $y$ with $4y \equiv 1 \pmod 8$. Consider $y$ even and $y$ odd separately, or use that an inverse exists only when $\gcd(4,8)=1$.

## Solution

Suppose $y$ is an inverse of $4$ modulo $8$, that is $4y \equiv 1 \pmod 8$.

- If $y$ is even, $y = 2k$, then $4y = 8k \equiv 0 \pmod 8$.
- If $y$ is odd, $y = 2k+1$, then $4y = 8k+4 \equiv 4 \pmod 8$.

Neither case can give $1$, so no inverse exists. Equivalently, $\gcd(4,8) = 4 \neq 1$, and the converse of the inverse theorem says that if $4$ had an inverse modulo $8$, then $4$ and $8$ would be relatively prime. Hence $\boxed{\text{no inverse}}$.

