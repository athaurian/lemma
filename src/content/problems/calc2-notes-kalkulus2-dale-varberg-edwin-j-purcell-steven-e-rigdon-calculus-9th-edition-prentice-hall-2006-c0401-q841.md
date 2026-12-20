---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q841"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus 9e - Chapter 8 Indeterminate Forms and Improper Integrals - Problem Set 8.2"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401"
question_number: 41
question_label: "8.2 Exercise 41"
points: null
language: "en"
topics:
  - "indeterminate-forms-and-improper-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0401-q841.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 441)"
rubric_files: []
has_diagram: false
has_illegible: false
---
## Problem

41. Find each limit. *Hint:* Transform to problems involving a continuous variable $x$. Assume that $a > 0$.

(a) $\lim_{n \to \infty} \sqrt[n]{a}$

(b) $\lim_{n \to \infty} \sqrt[n]{n}$

(c) $\lim_{n \to \infty} n(\sqrt[n]{a} - 1)$

(d) $\lim_{n \to \infty} n(\sqrt[n]{n} - 1)$

## Hint

Write $\sqrt[n]{a} = e^{(\ln a)/n}$ and $\sqrt[n]{n} = e^{(\ln n)/n}$. For (c) and (d) use $\frac{e^h - 1}{h} \to 1$.

## Solution

Replace $n$ by a continuous variable $x$ and use $\sqrt[x]{a} = e^{(\ln a)/x}$.

**(a)** Since $\ln a$ is fixed and $1/x \to 0$,
$$\lim_{n \to \infty} \sqrt[n]{a} = e^{0} = 1$$

**(b)** $\dfrac{\ln n}{n} \to 0$ (l'Hôpital), so
$$\lim_{n \to \infty} \sqrt[n]{n} = e^{0} = 1$$

**(c)** Write $h = \dfrac{\ln a}{n} \to 0$. Then
$$n(\sqrt[n]{a} - 1) = n\left(e^{(\ln a)/n} - 1\right) = (\ln a)\cdot \frac{e^{h} - 1}{h} \to (\ln a) \cdot 1 = \ln a$$

**(d)** With $h = \dfrac{\ln n}{n}$,
$$n(\sqrt[n]{n} - 1) = n\left(e^{(\ln n)/n} - 1\right) = \ln n \cdot \frac{e^{h} - 1}{h}$$
Since $\frac{e^h - 1}{h} \to 1$ and $\ln n \to \infty$, the limit is $\infty$.

$$\boxed{\text{(a) } 1 \quad \text{(b) } 1 \quad \text{(c) } \ln a \quad \text{(d) } \infty}$$
