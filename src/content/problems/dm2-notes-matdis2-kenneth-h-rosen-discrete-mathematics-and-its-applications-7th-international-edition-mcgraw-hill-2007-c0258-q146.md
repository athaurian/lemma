---
id: "dm2-notes-matdis2-kenneth-h-rosen-discrete-mathematics-and-its-applications-7th-international-edition-mcgraw-hill-2007-c0258-q146"
course: "dm2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Rosen, Discrete Mathematics and Its Applications, 7th International Edition - Section 4.3 Exercises (Primes and Greatest Common Divisors)"
paper_slug: "rosen-dm-7e-s4.3"
question_number: 45
question_label: "45"
points: null
language: "en"
topics:
  - "number-theory"
difficulty: 1
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/MD2/(Materi-Jadwal)/MATDIS2 - Kenneth H. Rosen. Discrete Mathematics and Its Applications, 7th International Edition, McGraw-Hill, 2007.pdf (p. 294)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

45. Describe the extended Euclidean algorithm using pseudocode.

## Hint

Track the Bézout coefficients $s_j$ and $t_j$ alongside the Euclidean remainders.

## Solution

    procedure extended_gcd(a, b: nonnegative integers)
      old_r := a; r := b
      old_s := 1; s := 0
      old_t := 0; t := 1
      while r != 0
        q := old_r div r
        (old_r, r) := (r, old_r - q * r)
        (old_s, s) := (s, old_s - q * s)
        (old_t, t) := (t, old_t - q * t)
      return (old_r, old_s, old_t)

At termination old_r = gcd(a, b) and old_s, old_t satisfy
$$\text{old\_r} = \text{old\_s} \cdot a + \text{old\_t} \cdot b.$$
The invariant $r_j = s_j a + t_j b$ holds for every remainder, as in the schema of the section: $s_j = s_{j-2} - q_{j-1} s_{j-1}$ and $t_j = t_{j-2} - q_{j-1} t_{j-1}$.
