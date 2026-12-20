---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0101-q65"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Chapter 1 Supplementary Exercises"
paper_slug: "alin-anton-11e-ch1sup"
question_number: 22
question_label: "22"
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

(Calculus required) If the entries of the matrix

$$C = \begin{bmatrix} c_{11}(x) & c_{12}(x) & \cdots & c_{1n}(x) \\ c_{21}(x) & c_{22}(x) & \cdots & c_{2n}(x) \\ \vdots & \vdots & & \vdots \\ c_{m1}(x) & c_{m2}(x) & \cdots & c_{mn}(x) \end{bmatrix}$$

are differentiable functions of $x$, then we define

$$\frac{dC}{dx} = \begin{bmatrix} c'_{11}(x) & c'_{12}(x) & \cdots & c'_{1n}(x) \\ c'_{21}(x) & c'_{22}(x) & \cdots & c'_{2n}(x) \\ \vdots & \vdots & & \vdots \\ c'_{m1}(x) & c'_{m2}(x) & \cdots & c'_{mn}(x) \end{bmatrix}.$$

Show that if the entries in $A$ and $B$ are differentiable functions of $x$ and the sizes of the matrices are such that the stated operations can be performed, then

(a) $\frac{d}{dx}(kA) = k\frac{dA}{dx}$

(b) $\frac{d}{dx}(A + B) = \frac{dA}{dx} + \frac{dB}{dx}$

(c) $\frac{d}{dx}(AB) = \frac{dA}{dx}B + A\frac{dB}{dx}$

## Hint

Work entry by entry, and use the ordinary sum, constant-multiple and product rules for differentiable functions of $x$.

## Solution

(a) The $(i, j)$ entry of $kA$ is $k a_{ij}(x)$, so

$$\left[\frac{d}{dx}(kA)\right]_{ij} = \frac{d}{dx}(k a_{ij}) = k a'_{ij} = k\left[\frac{dA}{dx}\right]_{ij}.$$

(b) The $(i, j)$ entry of $A + B$ is $a_{ij}(x) + b_{ij}(x)$, so

$$\left[\frac{d}{dx}(A + B)\right]_{ij} = \frac{d}{dx}(a_{ij} + b_{ij}) = a'_{ij} + b'_{ij} = \left[\frac{dA}{dx} + \frac{dB}{dx}\right]_{ij}.$$

(c) The $(i, j)$ entry of $AB$ is $\sum_k a_{ik}(x) b_{kj}(x)$, a finite sum of products of differentiable functions. Using the product rule and the linearity of the derivative,

$$\left[\frac{d}{dx}(AB)\right]_{ij} = \sum_k \frac{d}{dx}(a_{ik}b_{kj}) = \sum_k \left(a'_{ik}b_{kj} + a_{ik}b'_{kj}\right) = \left[\frac{dA}{dx}B + A\frac{dB}{dx}\right]_{ij}.$$

Since the entries agree for every $(i, j)$, the three identities hold.
