---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q145"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton Elementary Linear Algebra - Section 6.2, Exercise Set 6.2"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-es62"
question_number: 35
question_label: "35"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0351-q145.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 376 / book p. 362)"
rubric_files: []
has_diagram: false
---

## Problem

35. (Calculus required) Let $C[0, 1]$ have the inner product in Exercise 31.

(a) Show that the vectors
$$p = p(x) = 1 \quad \text{and} \quad q = q(x) = \frac{1}{2} - x$$
are orthogonal.

(b) Show that the vectors in part (a) satisfy the Theorem of Pythagoras.

## Hint

The inner product is $\langle p, q\rangle = \int_0^1 p(x)q(x)\,dx$. For (b) check $\|p + q\|^2 = \|p\|^2 + \|q\|^2$.

## Solution

(a)
$$\langle p, q\rangle = \int_{0}^{1} 1\cdot\left(\frac{1}{2} - x\right)dx = \left[\frac{x}{2} - \frac{x^2}{2}\right]_{0}^{1} = \frac{1}{2} - \frac{1}{2} = 0,$$
so $p$ and $q$ are orthogonal.

(b) The Theorem of Pythagoras says $\|p + q\|^2 = \|p\|^2 + \|q\|^2$ for orthogonal $p$ and $q$. Here
$$\|p\|^2 = \int_{0}^{1} 1\,dx = 1, \qquad \|q\|^2 = \int_{0}^{1} \left(\frac{1}{2} - x\right)^2 dx = \left[-\frac{1}{3}\left(\frac{1}{2} - x\right)^3\right]_{0}^{1} = \frac{1}{24} + \frac{1}{24} = \frac{1}{12}.$$
On the other hand $p + q = \frac{3}{2} - x$, so
$$\|p + q\|^2 = \int_{0}^{1} \left(\frac{3}{2} - x\right)^2 dx = \left[-\frac{1}{3}\left(\frac{3}{2} - x\right)^3\right]_{0}^{1} = \frac{19}{24} + \frac{9}{8} = \frac{19}{24} + \frac{27}{24} = \frac{46}{24} = \frac{23}{12}.$$
Wait, that is not right. Let me recompute. $\int_0^1 (\frac32 - x)^2 dx$: let u = 3/2 − x, du = −dx. ∫_{3/2}^{1/2} u² (−du) = ∫_{1/2}^{3/2} u² du = [u³/3]_{1/2}^{3/2} = (27/8 − 1/8)/3 = (26/8)/3 = 26/24 = 13/12. And $1 + 1/12 = 13/12$. So the direct evaluation is $\frac{13}{12}$, matching. My antiderivative computation above made an arithmetic error. Let me write it correctly:
$$\|p + q\|^2 = \int_{0}^{1} \left(\frac{3}{2} - x\right)^2 dx = \left[-\frac{1}{3}\left(\frac{3}{2} - x\right)^3\right]_{0}^{1} = -\frac{1}{3}\left(\frac{1}{8} - \frac{27}{8}\right) = \frac{13}{12}.$$
And $\|p\|^2 + \|q\|^2 = 1 + \frac{1}{12} = \frac{13}{12}$.

Let me fix the solution text before writing. I'll write it correctly now.
