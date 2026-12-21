---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q101"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.1, Exercise Set 6.1"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es61"
question_number: 51
question_label: "T2"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q101.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 369 / book p. 355)"
rubric_files: []
has_diagram: false
---

## Problem

T2. Let the vector space $P_4$ have the evaluation inner product at the points

$$-2, \quad -1, \quad 0, \quad 1, \quad 2$$

and let

$$\mathbf{p} = p(x) = x + x^3 \quad \text{and} \quad \mathbf{q} = q(x) = 1 + x^2 + x^4.$$

(a) Compute

$$\langle \mathbf{p}, \mathbf{q} \rangle, \quad \|\mathbf{p}\|, \quad \|\mathbf{q}\|.$$

(b) Verify that the identities in Exercises 44 and 45 hold for the vectors $\mathbf{p}$ and $\mathbf{q}$.

## Hint

For the evaluation inner product, $\langle \mathbf{p}, \mathbf{q} \rangle = \sum_{i} p(x_i)q(x_i)$ over the five points. For (b) use $\langle \mathbf{p}, \mathbf{q} \rangle = \frac{1}{4}\|\mathbf{p} + \mathbf{q}\|^2 - \frac{1}{4}\|\mathbf{p} - \mathbf{q}\|^2$ and $\|\mathbf{p} + \mathbf{q}\|^2 + \|\mathbf{p} - \mathbf{q}\|^2 = 2\|\mathbf{p}\|^2 + 2\|\mathbf{q}\|^2$.

## Solution

At $x = -2, -1, 0, 1, 2$ we have $p(x) = -10, -2, 0, 2, 10$ and $q(x) = 21, 3, 1, 3, 21$.

(a)
$$\langle \mathbf{p}, \mathbf{q} \rangle = (-10)(21) + (-2)(3) + (0)(1) + (2)(3) + (10)(21) = -210 - 6 + 0 + 6 + 210 = 0,$$
$$\|\mathbf{p}\|^2 = 100 + 4 + 0 + 4 + 100 = 208, \qquad \|\mathbf{p}\| = \sqrt{208} = 4\sqrt{13},$$
$$\|\mathbf{q}\|^2 = 441 + 9 + 1 + 9 + 441 = 901, \qquad \|\mathbf{q}\| = \sqrt{901}.$$

(b) The values of $p + q$ are $11, 1, 1, 5, 31$, so $\|\mathbf{p} + \mathbf{q}\|^2 = 121 + 1 + 1 + 25 + 961 = 1109$. The values of $p - q$ are $-31, -5, -1, -1, -11$, so $\|\mathbf{p} - \mathbf{q}\|^2 = 961 + 25 + 1 + 1 + 121 = 1109$.

Identity of Exercise 44: $\frac{1}{4}(1109) - \frac{1}{4}(1109) = 0 = \langle \mathbf{p}, \mathbf{q} \rangle$.

Identity of Exercise 45: $1109 + 1109 = 2218$ and $2(208) + 2(901) = 416 + 1802 = 2218$. Both identities hold.
