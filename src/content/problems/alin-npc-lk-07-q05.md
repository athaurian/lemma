---
id: "alin-npc-lk-07-q05"
course: "alin"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Lembar Kerja 7 - Transformasi Linear (Aljabar Linear CSGE602012)"
paper_slug: "alin-npc-lk-07"
question_number: 5
question_label: "5"
language: "id"
topics:
  - "linear-transformations"
difficulty: 2
question_format: "open"
verification: "self-derived"
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/Aljabar Linear Farrel (2025／2026 Ganjil)/LK/LK7 (tidak wajib dikumpulkan)/LK07_TL_Des2025.pdf (pp. 6-7)"
has_diagram: false
---

## Problem

5. Jawablah pertanyaan-pertanyaan terkait invers transformasi linear berikut:

a. Transformasi linear $T^{-1}$ adalah invers dari transformasi linear $T$ jika dan hanya jika:

- $(T \circ T^{-1})(\vec{a}) = ...$
- $(T^{-1} \circ T)(\vec{a}) = ...$

b. Jelaskan syarat suatu transformasi linear memiliki invers.

c. Berikan contoh transformasi linear yang memiliki invers beserta inversnya.

d. Jika $T$ adalah transformasi linear yang memiliki invers, tunjukkan bahwa $[T^{-1}] = [T]^{-1}$.

## Hint

An inverse must undo $T$ in both orders. For existence, think about injectivity and surjectivity. For (d), take the standard matrix of both sides of $T \circ T^{-1} = I$.

## Solution

a. $T^{-1}$ is the inverse of $T: V \to W$ when
- $(T \circ T^{-1})(\vec{a}) = \vec{a}$ for every $\vec{a} \in W$, i.e. $T \circ T^{-1} = I_{W}$, and
- $(T^{-1} \circ T)(\vec{a}) = \vec{a}$ for every $\vec{a} \in V$, i.e. $T^{-1} \circ T = I_{V}$.

The inverse of a linear transformation is itself linear: if $T^{-1}(u) = x$ and $T^{-1}(v) = y$, then $T(x+y) = T(x)+T(y) = u+v$, so $T^{-1}(u+v) = x+y = T^{-1}(u)+T^{-1}(v)$, and similarly $T^{-1}(\alpha u) = \alpha T^{-1}(u)$.

b. $T$ has an inverse if and only if $T$ is bijective: one-to-one (injective) and onto (surjective). Equivalently, $Kernel(T) = \{\mathbf{0}\}$ and $Range(T) = W$. For $T: \mathbb{R}^{n} \to \mathbb{R}^{n}$ with standard matrix $A$, this means $A$ is invertible, $\det(A) \neq 0$, or equivalently $rank(A) = n$.

c. Example: $T: \mathbb{R}^{2} \to \mathbb{R}^{2}$ given by $T(x,y) = (x+y,\ x-y)$. The inverse is
$$T^{-1}(u,v) = \left(\frac{u+v}{2},\ \frac{u-v}{2}\right).$$
Indeed $T(T^{-1}(u,v)) = \left(\frac{u+v}{2} + \frac{u-v}{2},\ \frac{u+v}{2} - \frac{u-v}{2}\right) = (u,v)$ and $T^{-1}(T(x,y)) = \left(\frac{x+y+x-y}{2},\ \frac{x+y-(x-y)}{2}\right) = (x,y)$. Another example is rotation by an angle $\theta$, whose inverse is rotation by $-\theta$.

d. Let $T: \mathbb{R}^{n} \to \mathbb{R}^{n}$ be invertible with standard matrix $[T] = A$. From $T \circ T^{-1} = I$ and $T^{-1} \circ T = I$, and since the standard matrix of a composition is the product of the standard matrices,
$$[T][T^{-1}] = I_{n} = [T^{-1}][T].$$
So $[T^{-1}]$ satisfies the defining equations of the inverse of $[T]$, hence $[T^{-1}] = [T]^{-1}$.