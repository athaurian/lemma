---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q62"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 19
question_label: "19"
language: "en"
topics:
  - "matrix-algebra"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (p. 116)"
rubric_files: []
has_diagram: false
---

## Problem

Prove: If $B$ is invertible, then $AB^{-1} = B^{-1}A$ if and only if $AB = BA$.

## Hint

Multiply the equation $AB^{-1} = B^{-1}A$ on both sides by $B$.

## Solution

Suppose first that $AB^{-1} = B^{-1}A$. Multiplying on the left and on the right by $B$ gives

$$B(AB^{-1})B = B(B^{-1}A)B \quad \Longrightarrow \quad BA = AB.$$

Conversely, suppose $AB = BA$. Multiplying on the left and on the right by $B^{-1}$ gives

$$B^{-1}ABB^{-1} = B^{-1}BAB^{-1} \quad \Longrightarrow \quad B^{-1}A = AB^{-1}.$$

Both directions use that $BB^{-1} = B^{-1}B = I$.
