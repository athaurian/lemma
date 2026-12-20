---
id: "alin-npc-lk-07-q11"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 11
question_label: "B5"
language: "id"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "B"
    text: "Benar"
  - key: "S"
    text: "Salah"
correct_choice: "B"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (p. 9)"
has_diagram: false
audit_notes:
  - "The printed codomain \"G\" in B5 is presumably a typo for \"W\". G is a transformation, not a vector space."
---

## Problem

5. Transformasi linear $F$ dan $G$ memetakan ruang vektor $V$ ke $W$. Jika diketahui $\alpha$ dan $\beta$ adalah skalar, maka $\alpha F + \beta G$ merupakan transformasi linear dari $V$ ke $G$.

Benar/Salah

Alasan/penjelasan:

## Hint

Check the two defining properties of linearity for the combination $H = \alpha F + \beta G$, using that $F$ and $G$ are themselves linear.

## Solution

**Benar.** Define $H = \alpha F + \beta G$ by $H(\boldsymbol{v}) = \alpha F(\boldsymbol{v}) + \beta G(\boldsymbol{v})$ for $\boldsymbol{v} \in V$. For $\boldsymbol{u}, \boldsymbol{v} \in V$ and a scalar $c$,
$$H(\boldsymbol{u}+\boldsymbol{v}) = \alpha F(\boldsymbol{u}+\boldsymbol{v}) + \beta G(\boldsymbol{u}+\boldsymbol{v}) = \alpha (F(\boldsymbol{u})+F(\boldsymbol{v})) + \beta (G(\boldsymbol{u})+G(\boldsymbol{v})) = H(\boldsymbol{u}) + H(\boldsymbol{v}),$$
and
$$H(c\boldsymbol{v}) = \alpha F(c\boldsymbol{v}) + \beta G(c\boldsymbol{v}) = \alpha c F(\boldsymbol{v}) + \beta c G(\boldsymbol{v}) = c H(\boldsymbol{v}).$$
So $\alpha F + \beta G$ is a linear transformation. Its codomain is $W$. The printed "dari $V$ ke $G$" is presumably a typo for "dari $V$ ke $W$".