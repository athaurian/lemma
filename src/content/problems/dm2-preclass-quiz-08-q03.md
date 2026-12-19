---
id: "dm2-preclass-quiz-08-q03"
course: "dm2"
academic_year: "2025/2026"
term: "Even"
assessment_type: "quiz"
assessment_title: "Pre-Class Quiz 08 (Discrete Mathematics 2)"
paper_slug: "dm2-preclass-quiz-08"
question_number: 3
question_label: "3"
points: 30
language: "id"
topics:
  - "relations"
difficulty: 2
question_format: "short-answer"
correct_choice: null
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/MD2/Preclass/Pre-Class Quiz 08_ Attempt review.pdf (pp. 4-6)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "SCeLE pre-class quiz attempt review, Question 3 partially correct (15.00/30.00)."
  - "Matching question with four relations. Each item has a merupakan/bukan dropdown and a checkbox group for the properties the relation lacks. Attempt selections were removed from the Problem section and the official key is tabulated in Rubric Notes."
  - "The source PDF draws the formulas as vector outlines. The statements were read from 300 DPI region renders and cross-checked against the tagged PDF's MathJax alt text."
  - "For R3 and R4 the review marks the attempt's merupakan wrong, so the accepted dropdown value bukan is inferred from that mark."
  - "Academic year and term are printed in the course breadcrumb (REG - Genap 2025/2026)."
---

## Problem

Tandai semua relasi yang merupakan relasi ekivalen dengan memilih opsi yang sesuai untuk masing-masing relasi berikut.

1. $R_1 = \{(0,0),(1,1),(2,2),(3,3)\}$ pada himpunan $A = \{0,1,2,3\}$ [Blank] relasi rekivalen. **Sifat yang tidak dimiliki relasi $R_1$:**

☐ tidak ada ☐ Refleksif ☐ Simetri ☐ Transitif

2. $R_2 = \{(0,0),(0,1),(0,2),(1,0),(1,1),(1,2),(2,0),(2,2),(3,3)\}$ pada himpunan $A = \{0,1,2,3\}$ [Blank] relasi rekivalen. **Sifat yang tidak dimiliki relasi $R_2$:**

☐ Transitif ☐ tidak ada ☐ Simetri ☐ Refleksif

3. $R_3 = \{(x,y) \mid x \text{ dapat mengerjakan soal yang sama dengan } y\}$ (domain $x$ dan $y$ adalah mahasiswa) [Blank] relasi rekivalen. **Sifat yang tidak dimiliki relasi $R_3$:**

☐ Transitif ☐ tidak ada ☐ Simetri ☐ Refleksif

4. $R_4 = \{(x,y) \mid x \text{ kuliah di fakultas yang sama dengan } y \text{ di UI}\}$ (domain $x$ dan $y$ adalah orang) [Blank] relasi rekivalen. **Sifat yang tidak dimiliki relasi $R_4$:**

☐ Simetri ☐ Transitif ☐ tidak ada ☐ Refleksif

## Hint

An equivalence relation must be reflexive, symmetric, and transitive. Test each property on each relation separately, and remember that one failed property is enough to rule out equivalence.

## Solution

**$R_1$.** This is the identity relation on $A$. Every element is related to itself, $(a,b) \in R_1$ forces $a = b$ so the reverse pair is present, and chains of equalities compose. All three properties are present, so $R_1$ is an equivalence relation and no property is missing.

**$R_2$.** Reflexive, because all four diagonal pairs are present. Not symmetric, because $(1,2) \in R_2$ but $(2,1) \notin R_2$. Not transitive, because $(2,0), (0,1) \in R_2$ but $(2,1) \notin R_2$. The missing properties are symmetry and transitivity.

**$R_3$.** A student can work on the same problem as themselves, and the condition is symmetric. It is not transitive: $x$ and $y$ could share problem $p$, $y$ and $z$ could share problem $q$, while $x$ and $z$ share no problem. The missing property is transitivity.

**$R_4$.** Two people in the same UI faculty are related in both directions, and sharing a faculty is transitive. It is not reflexive on the domain of all people, because a person who does not study at UI belongs to no UI faculty and is not related to themselves. The missing property is reflexivity.

## Rubric Notes

Point weight printed in the source: 30.00, attempt scored 15.00/30.00 (Question 3, state Partially correct).

Official key from the review:

| Item | Dropdown | Sifat yang tidak dimiliki |
| --- | --- | --- |
| $R_1$ | merupakan (attempt, marked correct) | tidak ada |
| $R_2$ | bukan (attempt, marked correct) | Simetri, Transitif |
| $R_3$ | bukan (the attempt's merupakan is marked wrong) | Transitif |
| $R_4$ | bukan (the attempt's merupakan is marked wrong) | Refleksif |

Instructor notes printed on p. 6 (verbatim):

- Jawaban soal no 2, sifat yang tidak dimiliki tidak hanya simetri saja, tetapi simetri dan transitif
- Tambahan domain untuk memperjelas soal no 3 dan 4

All four relations were re-checked with Python on explicit models, and the property list matches the official key.
