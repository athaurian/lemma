---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-q22"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Chapter 8 Supplementary Exercises"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0501-ch8sup"
question_number: 4
question_label: "4"
language: "en"
topics:
  - "linear-transformations"
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 502 / book p. 488)"
rubric_files: []
has_diagram: false
---

## Problem

Let $\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_m$ be fixed vectors in $R^n$. Let $T : R^n \to R^m$ be the function defined by
$$T(\mathbf{x}) = (\mathbf{x} \cdot \mathbf{v}_1, \mathbf{x} \cdot \mathbf{v}_2, \dots, \mathbf{x} \cdot \mathbf{v}_m),$$
where $\mathbf{x} \cdot \mathbf{v}_i$ is the Euclidean inner product on $R^n$.

(a) Show that $T$ is a linear transformation.

(b) Show that the matrix with row vectors $\mathbf{v}_1, \mathbf{v}_2, \dots, \mathbf{v}_m$ is the standard matrix for $T$.

## Hint

Use bilinearity of the dot product: $\mathbf{x} \cdot \mathbf{v}$ is linear in $\mathbf{x}$.

## Solution

(a) For vectors $\mathbf{x}, \mathbf{y}$ and a scalar $k$,
$$T(\mathbf{x} + \mathbf{y}) = ((\mathbf{x} + \mathbf{y}) \cdot \mathbf{v}_i)_{i=1}^m = (\mathbf{x} \cdot \mathbf{v}_i + \mathbf{y} \cdot \mathbf{v}_i)_{i=1}^m = T(\mathbf{x}) + T(\mathbf{y}),$$
$$T(k\mathbf{x}) = ((k\mathbf{x}) \cdot \mathbf{v}_i)_{i=1}^m = k(\mathbf{x} \cdot \mathbf{v}_i)_{i=1}^m = k\,T(\mathbf{x}).$$
So $T$ is linear.

(b) Let $M$ be the $m \times n$ matrix whose $i$-th row is $\mathbf{v}_i^T$. For any $\mathbf{x} \in R^n$, the $i$-th entry of $M\mathbf{x}$ is the dot product of the $i$-th row of $M$ with $\mathbf{x}$, that is, $\mathbf{v}_i \cdot \mathbf{x} = \mathbf{x} \cdot \mathbf{v}_i$. Hence $M\mathbf{x} = T(\mathbf{x})$ for every $\mathbf{x}$, so $M$ is the standard matrix for $T$.
