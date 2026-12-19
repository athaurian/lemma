---
id: "dm2-slides-01-teori-bilangan-part-2-220912-q06"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Discrete Mathematics 2 - 01 Teori Bilangan (Part 2)"
paper_slug: "dm2-slides-01-teori-bilangan-part-2-220912"
question_number: 6
question_label: "Contoh"
points: null
language: "id"
topics:
  - "number-theory"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/dm2-slides-01-teori-bilangan-part-2-220912-q06.py"
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/Slides/01 - Teori Bilangan/01 - Teori Bilangan (Part 2) 220912.pdf (p. 16)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The slide deck prints no academic year or term. The file name carries the date code 220912."
---

## Problem

Apakah 10, 19, dan 24 merupakan bilangan-bilangan yang pairwise relatively prime?

Cari $\gcd(10, 19) = ?$

Cari $\gcd(10, 24) = ?$

Cari $\gcd(19, 24) = ?$

Apakah semua gcd dari pasangan bilangan yang memenuhi syarat adalah 1?

Apakah 12, 17, 35, dan 42 merupakan bilangan-bilangan yang pairwise relatively prime?

## Hint

Compute each pairwise gcd separately, and remember that one pair with gcd greater than $1$ is enough to destroy the pairwise property.

## Solution

$\gcd(10, 19) = 1$, $\gcd(10, 24) = 2$, and $\gcd(19, 24) = 1$. Not every pairwise gcd equals $1$, because $10$ and $24$ share the factor $2$, so $10, 19, 24$ are not pairwise relatively prime.

For $12, 17, 35, 42$ the six pairwise gcds are
$$\gcd(12, 17) = 1, \quad \gcd(12, 35) = 1, \quad \gcd(12, 42) = 6,$$
$$\gcd(17, 35) = 1, \quad \gcd(17, 42) = 1, \quad \gcd(35, 42) = 7.$$
Since $\gcd(12, 42) = 6 \ne 1$ and $\gcd(35, 42) = 7 \ne 1$, the four numbers are not pairwise relatively prime.
