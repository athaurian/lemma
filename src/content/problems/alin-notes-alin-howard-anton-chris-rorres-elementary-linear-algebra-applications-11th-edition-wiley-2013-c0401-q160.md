---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q160"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 443 / book p. 429)"
rubric_files: []
has_diagram: false
---

## Problem

35. What property must a symmetric $2 \times 2$ matrix $A$ have for $\mathbf{x}^TA\mathbf{x} = 1$ to represent a circle?

## Hint

After an orthogonal change of variable the equation is $\lambda_1 x'^2 + \lambda_2 y'^2 = 1$. When is this a circle?

## Solution

After an orthogonal change of variable, $\mathbf{x}^TA\mathbf{x} = 1$ becomes
$$\lambda_1 x'^2 + \lambda_2 y'^2 = 1$$
where $\lambda_1, \lambda_2$ are the eigenvalues of $A$. This represents a circle exactly when the two eigenvalues are equal and positive, that is,
$$A = \lambda I \quad \text{with } \lambda > 0.$$
In that case the equation is $\lambda(x'^2 + y'^2) = 1$, a circle of radius $1/\sqrt{\lambda}$.
