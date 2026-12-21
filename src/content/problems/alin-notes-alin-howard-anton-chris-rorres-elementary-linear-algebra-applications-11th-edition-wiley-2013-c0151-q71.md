---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q71"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 3.2 (Norm, Dot Product, and Distance in R^n)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-es32"
question_number: 37
question_label: "T1"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0151-q71.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 169 / book p. 155)"
rubric_files: []
has_diagram: false
---

## Problem

T1. Let $\mathbf{u}$ be a vector in $\mathbb{R}^{100}$ whose $i$th component is $i$, and let $\mathbf{v}$ be the vector in $\mathbb{R}^{100}$ whose $i$th component is $1/(i + 1)$. Find the dot product of $\mathbf{u}$ and $\mathbf{v}$.

## Hint

Split $\dfrac{i}{i+1} = 1 - \dfrac{1}{i+1}$ and use the harmonic sum $H_{101} = 1 + \tfrac{1}{2} + \cdots + \tfrac{1}{101}$.

## Solution

$$\mathbf{u}\cdot\mathbf{v} = \sum_{i=1}^{100} \frac{i}{i+1} = \sum_{i=1}^{100}\left(1 - \frac{1}{i+1}\right) = 100 - (H_{101} - 1) = 101 - H_{101} \approx 95.8027,$$

where $H_{101} \approx 5.197279$ is the $101$st harmonic number.
