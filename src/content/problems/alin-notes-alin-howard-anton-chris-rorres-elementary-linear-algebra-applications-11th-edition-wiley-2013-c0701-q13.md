---
id: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q13"
course: "alin"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Anton, Elementary Linear Algebra: Applications Version, 11th Edition - Exercise Set 10.18 (A Least Squares Model for Human Hearing)"
paper_slug: "alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-ex1018"
question_number: 5
question_label: "5"
language: "en"
topics:
  - "inner-product-spaces"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/alin-notes-alin-howard-anton-chris-rorres-elementary-linear-algebra-applications-11th-edition-wiley-2013-c0701-q13.py"
source_files:
  - "npc-guide/semester-2/Alin/(Materi-Jadwal)/ALIN - Howard Anton, Chris Rorres. Elementary Linear Algebra Applications, 11th Edition, Wiley, 2013.pdf (PDF p. 710 / book p. 696)"
rubric_files: []
has_diagram: false
---

## Problem

Find the trigonometric polynomial of arbitrary order $n$ that is the least squares approximation to the function $f(t)$ over the interval $[0, T]$, where
$$f(t) = \begin{cases} t, & 0 \le t \le \frac{1}{2}T \\ T - t, & \frac{1}{2}T < t \le T \end{cases}$$

## Hint

The graph is a triangular pulse symmetric about $T/2$. Use Theorem 10.18.2, split each integral at $T/2$, and note that the even harmonics vanish.

## Solution

By Theorem 10.18.2,
$$a_k = \frac{2}{T}\int_0^T f(t)\cos\frac{2k\pi t}{T}\,dt, \qquad b_k = \frac{2}{T}\int_0^T f(t)\sin\frac{2k\pi t}{T}\,dt.$$
The function $f$ is even about $T/2$, while $\sin\frac{2k\pi t}{T}$ is odd about $T/2$, so $b_k = 0$ for all $k$. For the cosine terms, splitting at $T/2$ and substituting $s = t - T/2$ gives
$$a_k = \frac{2}{T}\int_{-T/2}^{T/2}\left(\frac{T}{2}-|s|\right)\cos\frac{2k\pi s}{T}\,ds = \begin{cases} -\dfrac{2T}{k^2\pi^2}, & k \text{ odd} \\ 0, & k \text{ even} \end{cases}$$
for $k \ge 1$, and
$$a_0 = \frac{2}{T}\cdot\frac{T^2}{4} = \frac{T}{2}.$$
Hence
$$g(t) = \frac{T}{4} - \frac{2T}{\pi^2}\sum_{\substack{1 \le m \le n \\ m \text{ odd}}}\frac{1}{m^2}\cos\frac{2m\pi t}{T} = \frac{T}{4} - \frac{8T}{\pi^2}\sum_{\substack{1 \le m \le n \\ m \text{ odd}}}\frac{1}{(2m)^2}\cos\frac{2m\pi t}{T}.$$
