---
id: "alin-npc-lk-08-q08"
course: "alin"
academic_year: "2022/2023"
term: "Odd"
assessment_type: "worksheet"
assessment_title: "Pembahasan LK 8 - Aljabar Linear Gasal 2022/2023"
paper_slug: "alin-npc-lk-08"
question_number: 8
question_label: "8"
points: null
language: "id"
topics:
  - "linear-transformations"
  - "vector-spaces"
difficulty: 1
question_format: "open"
verification: "rubric-verified"
verification_script: null
source_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 10-11)"
rubric_files:
  - "npc-guide/semester-2/Alin/alin drive kak sean/LK/Solusi LK 2022／2023 Ganjil/Pembahasan LK8.pdf (p. 10-11)"
has_diagram: false
has_illegible: false
rubric_typo_suspected: true
audit_notes:
  - "Only the Pembahasan (solutions) PDF exists in the archive for LK 8, so it is listed as both the source of the statements and the official rubric."
---

## Problem

$T : \mathbb{R}^n \to \mathbb{R}^m$

a. Matriks standar $[T]$ berordo $m \times n$

b. $\operatorname{Null}([T]) = \operatorname{kernel}(T)$

c. $\operatorname{Kernel}(T) = \{\mathbf{u} \in \mathbb{R}^n \mid T(\mathbf{u}) = \mathbf{0}\}$

d. $\operatorname{Range}(T) = \{T(\mathbf{u}) \mid \mathbf{u} \in \mathbb{R}^n\}$

e. Hubungan $\operatorname{kernel}(T)$ dan $\operatorname{null}([T])$ adalah keduanya merupakan himpunan yang sama

f. $\operatorname{Null}([T])$ adalah subruang dari $\mathbb{R}^n$

g. $\operatorname{Range}(T)$ adalah subruang dari $\mathbb{R}^m$

h. $\operatorname{Nulitas}(T)$ adalah dimensi dari $\operatorname{kernel}(T)$

i. $\operatorname{Rank}(T)$ adalah dimensi dari $\operatorname{range}(T)$

j. $\operatorname{Nulitas}(T) + \operatorname{Rank}(T) = m$

k. $T$ satu-satu jika dan hanya jika $\operatorname{kernel}(T) = \{\mathbf{0}\}$

## Hint

Write $T(\mathbf{u}) = [T]\mathbf{u}$ with $[T]$ an $m \times n$ matrix. The kernel is the null space of $[T]$, the range is its column space, and the rank-nullity theorem counts the columns, not the rows.

## Solution

a. If $T(\mathbf{u}) = A\mathbf{u}$ with $A = [T]$, then $A$ has $n$ columns (one per input coordinate) and $m$ rows (one per output coordinate), so $[T]$ is $m \times n$.

b. Both sets are $\{\mathbf{u} \in \mathbb{R}^n \mid [T]\mathbf{u} = \mathbf{0}\}$, so they are equal.

c. This is the definition of the kernel.

d. This is the definition of the range for the domain $\mathbb{R}^n$.

e. They are the same set, as in b.

f. The null space of an $m \times n$ matrix is a subspace of $\mathbb{R}^n$: it contains $\mathbf{0}$ and is closed under addition and scalar multiplication, since $[T](\mathbf{u} + \mathbf{v}) = [T]\mathbf{u} + [T]\mathbf{v}$ and $[T](k\mathbf{u}) = k[T]\mathbf{u}$.

g. The column space of $[T]$ is a subspace of $\mathbb{R}^m$: it is the span of the $n$ columns, each a vector in $\mathbb{R}^m$.

h. This is the definition of nullity.

i. This is the definition of rank.

j. This is false as stated. The rank-nullity theorem gives $\operatorname{nulitas}(T) + \operatorname{rank}(T) = n$, the dimension of the domain $\mathbb{R}^n$, not $m$. For example, $T : \mathbb{R}^3 \to \mathbb{R}^2$ with $T(x_1,x_2,x_3) = (x_1+x_3, 2x_1+x_2+3x_3)$ has rank $2$ and nullity $1$, and $2 + 1 = 3 = n \neq m = 2$.

k. If $T$ is one-to-one and $T(\mathbf{u}) = \mathbf{0} = T(\mathbf{0})$, then $\mathbf{u} = \mathbf{0}$, so the kernel is $\{\mathbf{0}\}$. Conversely, if the kernel is $\{\mathbf{0}\}$ and $T(\mathbf{u}) = T(\mathbf{v})$, then $T(\mathbf{u} - \mathbf{v}) = \mathbf{0}$, hence $\mathbf{u} - \mathbf{v} = \mathbf{0}$ and $\mathbf{u} = \mathbf{v}$.

## Rubric Notes

Official answer key (Pembahasan LK 8, pp. 10-11), verbatim:

> $T : \mathbb{R}^n \to \mathbb{R}^m$
>
> a. Matriks standar $[T]$ berordo $m \times n$
>
> b. $\operatorname{Null}([T]) = \operatorname{kernel}(T)$
>
> c. $\operatorname{Kernel}(T) = \{\mathbf{u} \in \mathbb{R}^n \mid T(\mathbf{u}) = \mathbf{0}\}$
>
> d. $\operatorname{Range}(T) = \{T(\mathbf{u}) \mid \mathbf{u} \in \mathbb{R}^n\}$
>
> e. Hubungan $\operatorname{kernel}(T)$ dan $\operatorname{null}([T])$ adalah keduanya merupakan himpunan yang sama
>
> f. $\operatorname{Null}([T])$ adalah subruang dari $\mathbb{R}^n$
>
> g. $\operatorname{Range}(T)$ adalah subruang dari $\mathbb{R}^m$
>
> h. $\operatorname{Nulitas}(T)$ adalah dimensi dari $\operatorname{kernel}(T)$
>
> i. $\operatorname{Rank}(T)$ adalah dimensi dari $\operatorname{range}(T)$
>
> j. $\operatorname{Nulitas}(T) + \operatorname{Rank}(T) = m$
>
> k. $T$ satu-satu jika dan hanya jika $\operatorname{kernel}(T) = \{\mathbf{0}\}$

[Verification Note: Item j is printed as $= m$ but the rank-nullity theorem gives $= n$. Checked with SymPy on the standard matrix of $T : \mathbb{R}^3 \to \mathbb{R}^2$, $T(x_1,x_2,x_3) = (x_1+x_3, 2x_1+x_2+3x_3)$: rank $2$, nullity $1$, sum $3 = n$.]
