---
id: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-q052
course: calc2
academic_year: Unknown
term: Unknown
assessment_type: textbook
assessment_title: 'Varberg Calculus 9e - Problem Set 6.4'
paper_slug: calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0351-ps64
question_number: 52
question_label: '52'
points: null
language: en
topics:
- derivative-and-integral-review
difficulty: 3
question_format: open
verification: self-derived
verification_script: null
rubric_files: []
source_files:
- npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (PDF p. 356 / book p. 347)
has_diagram: false
---
## Problem

52. Let $f_u(x) = x^u e^{-x}$ for $x \ge 0$. Show that for any fixed $u > 0$:

(a) $f_u(x)$ attains its maximum at $x_0 = u$;

(b) $f_u(u) > f_u(u+1)$ and $f_{u+1}(u+1) > f_{u+1}(u)$ imply

$$\left(\frac{u+1}{u}\right)^u < e < \left(\frac{u+1}{u}\right)^{u+1}$$

(c) $\frac{u}{u+1}e < \left(\frac{u+1}{u}\right)^u < e$.

Conclude from part (c) that $\lim_{u\to\infty}\left(1+\frac{1}{u}\right)^u = e$.

## Hint

Differentiate and factor. In (b) substitute the values into the definition and solve each inequality for $e$.

## Solution

**(a)** By the product rule,

$$f_u'(x) = ux^{u-1}e^{-x} - x^u e^{-x} = x^{u-1}e^{-x}(u - x).$$

For $x > 0$, $f_u'$ vanishes only at $x = u$, and $u - x$ changes from positive to negative there. So $f_u$ attains its maximum at $x_0 = u$.

**(b)** First,
$$f_u(u) = u^ue^{-u}, \qquad f_u(u+1) = (u+1)^ue^{-(u+1)}.$$
The inequality $f_u(u) > f_u(u+1)$ becomes
$$u^ue^{-u} > (u+1)^ue^{-(u+1)} \iff e > \left(\frac{u+1}{u}\right)^u.$$
Second,
$$f_{u+1}(u+1) = (u+1)^{u+1}e^{-(u+1)}, \qquad f_{u+1}(u) = u^{u+1}e^{-u}.$$
The inequality $f_{u+1}(u+1) > f_{u+1}(u)$ becomes
$$(u+1)^{u+1}e^{-(u+1)} > u^{u+1}e^{-u} \iff \left(\frac{u+1}{u}\right)^{u+1} > e.$$
Combining the two,
$$\left(\frac{u+1}{u}\right)^u < e < \left(\frac{u+1}{u}\right)^{u+1}.$$

**(c)** The right inequality is the first one from (b). For the left inequality, multiply the second inequality of (b) by $\dfrac{u}{u+1} > 0$:
$$\frac{u}{u+1}\left(\frac{u+1}{u}\right)^{u+1} = \left(\frac{u+1}{u}\right)^{u} > \frac{u}{u+1}e.$$

**Conclusion.** As $u \to \infty$, $\dfrac{u}{u+1} \to 1$, so the lower bound $\dfrac{u}{u+1}e$ and the upper bound $e$ both tend to $e$. By the squeeze theorem,
$$\lim_{u\to\infty}\left(1+\frac{1}{u}\right)^u = \lim_{u\to\infty}\left(\frac{u+1}{u}\right)^u = e.$$
