---
id: "alin-slides-2020-2021-ganjil-kki-reg-pembahasan-pg-q60"
course: "alin"
academic_year: "2020/2021"
term: "Odd"
assessment_type: "uas"
assessment_title: "Final Term Exam Part 1: MC / TF (Aljabar Linear Gasal 2020/2021)"
paper_slug: "alin-uas-2020-kki-pg"
question_number: 60
question_label: "60"
points: 1
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
  - "linear-transformations"
difficulty: 2
question_format: "mcq"
choices:
  - key: "a"
    text: '$\operatorname{Range}(T) = R^{2}$'
  - key: "b"
    text: 'Geometric multiplicity of eigen value $2$ is $1$'
  - key: "c"
    text: 'Eigen space $E_{2} = R^{2}$'
  - key: "d"
    text: 'Eigen value $(T) = 2$'
correct_choice: "b"
verification: "rubric-verified"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/UAS Prep/2020／2021-Ganjil-KKI+REG-Pembahasan-PG.pdf (p. 20)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The source prints no option letters. The letters a-d were added to match the frontmatter choices."
---

## Problem

These are properties of linear operator dilation with factor $2$ in $R^{2}$, **except**..

a. $\operatorname{Range}(T) = R^{2}$

b. Geometric multiplicity of eigen value $2$ is $1$

c. Eigen space $E_{2} = R^{2}$

d. Eigen value $(T) = 2$

## Hint

Dilation with factor 2 is $T(\mathbf{x}) = 2\mathbf{x}$, which stretches every direction by the same amount.

## Solution

$T = 2I$ on $R^{2}$.

- d. The only eigenvalue is $2$.
- a. $T$ is invertible, so $\operatorname{Range}(T) = R^{2}$.
- c. $E_{2} = \operatorname{Null}(2I - 2I) = R^{2}$.
- b. is the exception: $\dim E_{2} = \dim R^{2} = 2$, so the geometric multiplicity is $2$, not $1$.

The answer is **b**.

## Rubric Notes

Moodle review: Question 60, Correct, Mark 1.00 out of 1.00. Accepted answer: Geometric multiplicity of eigen value 2 is 1, with the handwritten note 'yd dimnya'.
