---
id: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd-q06"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Asistensi Aljabar Linear Ke-4 (Kelas A & B, RHKD)"
paper_slug: "alin-worksheet-npc-asistensi-aljabar-linear-kelas-a-b-rhkd"
question_number: 6
question_label: "NO 06"
points: null
language: "id"
topics:
  - "inner-product-spaces"
difficulty: 1
question_format: "true-false"
choices:
  - key: "Benar"
    text: "Benar"
  - key: "Salah"
    text: "Salah"
correct_choice: "Benar"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/Asistensi/Asistensi Aljabar Linear Kelas A & B (RHKD).pdf (pp. 11-12)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The answer slide prints 'Jawaban: Salah' and claims that the symmetry axiom is violated. The form is in fact symmetric, while positivity fails for a = (1,-1,0). The answer Benar is used here, with the discrepancy explained in the Solution."
---

## Problem

$\langle a,b\rangle = a_1b_2 + a_2b_1 + 2a_3b_3$ bukan hasil kali dalam di $\mathbb{R}^3$ karena melanggar aksioma positif.

## Hint

Test each axiom with a concrete vector. For positivity, try a vector with one positive and one negative coordinate.

## Solution

**Benar.**

Check the axioms one by one.

Symmetry is satisfied, because swapping $a$ and $b$ does not change the expression:
$$\langle a,b\rangle = a_1b_2 + a_2b_1 + 2a_3b_3 = b_1a_2 + b_2a_1 + 2b_3a_3 = \langle b,a\rangle.$$
Additivity and homogeneity are satisfied because the expression is a sum of terms that are linear in each vector.

Positivity fails. For $a = (1,-1,0)$,
$$\langle a,a\rangle = a_1a_2 + a_2a_1 + 2a_3^{2} = 2(1)(-1) + 0 = -2 < 0.$$

So the form is not an inner product, and positivity is indeed the axiom that fails.

[Verification Note: the answer slide says Salah and claims that the symmetry axiom is violated. Swapping $a$ and $b$ does not change the expression, which shows that the form is symmetric. The form is not positive definite, as the counterexample shows, which makes the T/F statement Benar.]
