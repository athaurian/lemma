---
id: "alin-slides-07-2a-aljabar-matriks-feb-2023-q05"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Linear Algebra - Aljabar Matriks (bagian a) (Feb 2023)"
paper_slug: "alin-slides-07-2a-aljabar-matriks-feb-2023"
question_number: 5
question_label: "Perkalian matriks dengan skalar"
points: null
language: "id"
topics:
  - "matrix-algebra"
difficulty: 1
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-slides-07-2a-aljabar-matriks-feb-2023-q05.py"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/PPT/07_2a Aljabar Matriks Feb 2023.pptx (slide 17)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "The deck prints no academic year, term, or point weights, so those fields are Unknown or null."
---

## Problem

Diberikan matriks
$$A = \begin{bmatrix} 10 & 22 \\ 1 & -1 \end{bmatrix}$$
dan $(kA)_{ij} = k \cdot (A)_{ij} = k a_{ij}$.

Hitung $0A$ dan $3A$. Lengkapi juga pernyataan: jika $cA$ matriks nol maka ...

## Hint

A scalar multiplies every entry. For the last part, each entry of $cA$ is the real product $c \cdot a_{ij}$.

## Solution

$$0A = \begin{bmatrix} 0 \cdot 10 & 0 \cdot 22 \\ 0 \cdot 1 & 0 \cdot (-1) \end{bmatrix} = \begin{bmatrix} 0 & 0 \\ 0 & 0 \end{bmatrix} = O,$$
$$3A = \begin{bmatrix} 3 \cdot 10 & 3 \cdot 22 \\ 3 \cdot 1 & 3 \cdot (-1) \end{bmatrix} = \begin{bmatrix} 30 & 66 \\ 3 & -3 \end{bmatrix}.$$

If $cA = O$, then $c \cdot a_{ij} = 0$ for every entry. A product of real numbers is zero only when one factor is zero, so either $c = 0$ or every $a_{ij} = 0$, that is, $A = O$. Hence $cA = O$ implies $c = 0$ or $A = O$.
