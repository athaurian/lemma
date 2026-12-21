---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q97"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 8.1 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-ex81"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "linear-transformations"
  - "vectors-in-plane-and-space"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0451-q97.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 471 / book p. 457)"
rubric_files: []
has_diagram: false
---

## Problem

31. Let $v_1$, $v_2$, and $v_3$ be vectors in a vector space $V$, and let $T : V \to \mathbb{R}^3$ be a linear transformation for which
$$T(v_1) = (1, -1, 2), \quad T(v_2) = (0, 3, 2), \quad T(v_3) = (-3, 1, 2)$$
Find $T(2v_1 - 3v_2 + 4v_3)$.

## Hint

Use linearity to pull the coefficients out: $T(2v_1 - 3v_2 + 4v_3) = 2T(v_1) - 3T(v_2) + 4T(v_3)$.

## Solution

By linearity,
$$T(2v_1 - 3v_2 + 4v_3) = 2T(v_1) - 3T(v_2) + 4T(v_3).$$
Substituting the given values,
$$= 2(1,-1,2) - 3(0,3,2) + 4(-3,1,2) = (2, -2, 4) + (0, -9, -6) + (-12, 4, 8) = (-10, -7, 6).$$
