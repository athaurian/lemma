---
id: "alin-notes-anton-elementary-linear-algebra-12th-c0351-q141"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra, 12th Edition - Exercise Set 6.2 (Angle and Orthogonality in Inner Product Spaces)"
paper_slug: "alin-notes-anton-elementary-linear-algebra-12th-c0351"
question_number: 141
question_label: "6.2 Exercise 46"
points: null
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "textbooks/alin/anton_elementary_linear_algebra_12th.pdf (PDF p. 374 / book p. 360)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Use the Cauchy–Schwarz inequality to prove that for all real values of $a$, $b$, and $\theta$,

$$(a\cos\theta+b\sin\theta)^2 \le a^2+b^2.$$

## Hint

Apply Cauchy–Schwarz in $R^2$ to the vectors $(a,b)$ and $(\cos\theta,\sin\theta)$.

## Solution

In $R^2$ with the Euclidean inner product,

$$(a,b)\cdot(\cos\theta,\sin\theta) = a\cos\theta+b\sin\theta,$$

and $\|(a,b)\| = \sqrt{a^2+b^2}$, $\|(\cos\theta,\sin\theta)\| = \sqrt{\cos^2\theta+\sin^2\theta} = 1$. Cauchy–Schwarz gives

$$|a\cos\theta+b\sin\theta| \le \sqrt{a^2+b^2}\cdot 1,$$

and squaring both sides yields the claim.
