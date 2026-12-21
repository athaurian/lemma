---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q50"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 50
question_label: "50"
points: 1
language: "en"
topics:
  - "linear-transformations"
difficulty: 1
question_format: "true-false"
choices:
  - key: "True"
    text: "True"
  - key: "False"
    text: "False"
correct_choice: "True"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints 'from V to G' at the end of the statement, presumably meaning W. Kept verbatim."
---

## Problem

If linear transformations $f$ and $g$ maps vector space $V$ to $W$, $\alpha$ and $\beta$ are scalar, then $\alpha f + \beta g$ is also a linear transformation from $V$ to $G$.

## Hint

Check additivity and homogeneity of $(\alpha f + \beta g)$ using the same properties for $f$ and $g$.

## Solution

For $\mathbf{u}, \mathbf{v} \in V$ and a scalar $c$:

$$(\alpha f + \beta g)(\mathbf{u} + \mathbf{v}) = \alpha f(\mathbf{u} + \mathbf{v}) + \beta g(\mathbf{u} + \mathbf{v}) = (\alpha f + \beta g)(\mathbf{u}) + (\alpha f + \beta g)(\mathbf{v}),$$

and similarly $(\alpha f + \beta g)(c\mathbf{u}) = c(\alpha f + \beta g)(\mathbf{u})$. So the combination is linear (with codomain $W$, printed as $G$). The statement is **True**.

## Rubric Notes

Moodle review: Question 50, Correct, Mark 1.00 out of 1.00. Accepted answer: True.
