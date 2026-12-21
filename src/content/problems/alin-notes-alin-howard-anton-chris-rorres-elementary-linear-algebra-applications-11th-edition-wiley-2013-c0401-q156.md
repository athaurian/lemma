---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-q156"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 7.3 Exercise Set"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0401-ex73"
question_number: 31
question_label: "31"
language: "en"
topics:
  - "eigenvalues-and-eigenvectors"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 442 / book p. 428)"
rubric_files: []
has_diagram: false
---

## Problem

31. Let $\mathbf{x}^TA\mathbf{x}$ be a quadratic form in the variables $x_1, x_2, \dots, x_n$, and define $T : R^n \to R$ by $T(\mathbf{x}) = \mathbf{x}^TA\mathbf{x}$.
(a) Show that $T(\mathbf{x}+\mathbf{y}) = T(\mathbf{x}) + 2\mathbf{x}^TA\mathbf{y} + T(\mathbf{y})$.
(b) Show that $T(c\mathbf{x}) = c^2T(\mathbf{x})$.

## Hint

Expand $\langle A(\mathbf{x}+\mathbf{y}), \mathbf{x}+\mathbf{y}\rangle$ and use that $A$ is symmetric, so $\mathbf{x}^TA\mathbf{y} = \mathbf{y}^TA\mathbf{x}$.

## Solution

(a)
$$T(\mathbf{x}+\mathbf{y}) = (\mathbf{x}+\mathbf{y})^TA(\mathbf{x}+\mathbf{y}) = \mathbf{x}^TA\mathbf{x} + \mathbf{x}^TA\mathbf{y} + \mathbf{y}^TA\mathbf{x} + \mathbf{y}^TA\mathbf{y}.$$
Since $A$ is symmetric, $\mathbf{y}^TA\mathbf{x} = (\mathbf{y}^TA\mathbf{x})^T = \mathbf{x}^TA^T\mathbf{y} = \mathbf{x}^TA\mathbf{y}$, so
$$T(\mathbf{x}+\mathbf{y}) = T(\mathbf{x}) + 2\mathbf{x}^TA\mathbf{y} + T(\mathbf{y}).$$
(b)
$$T(c\mathbf{x}) = (c\mathbf{x})^TA(c\mathbf{x}) = c^2\,\mathbf{x}^TA\mathbf{x} = c^2T(\mathbf{x}).$$
