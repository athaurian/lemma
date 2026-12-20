---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q018"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.3, Problem Set 5.3"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps53"
question_number: 18
question_label: "18"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q018.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 302)"
rubric_files: []
has_diagram: false
---

## Problem

Follow the directions of Problem 17, but revolve $R$ about the line $y = 4$.

## Hint

Here $R$ is again the region between $x = \sqrt{y}$ and $x = y^3/32$ for $0 \le y \le 4$. The axis $y = 4$ is horizontal, so a horizontal slice at height $y$ sweeps a shell of radius $4 - y$ and length $\sqrt{y} - y^3/32$.

## Solution

As in Problem 17, $R$ is
$$R = \left\{(x, y) : 0 \le y \le 4,\ \frac{y^3}{32} \le x \le \sqrt{y}\right\}.$$

A horizontal slice at height $y$ has length $\sqrt{y} - y^3/32$ and lies $4 - y$ units from the line $y = 4$. The shell it sweeps out has approximate volume
$$\Delta V \approx 2\pi(4 - y)\left(\sqrt{y} - \frac{y^3}{32}\right)\Delta y,$$
so
$$V = 2\pi\int_{0}^{4}(4 - y)\left(\sqrt{y} - \frac{y^3}{32}\right)dy.$$

Split the integrand:
$$\int_{0}^{4}\left(4y^{1/2} - y^{3/2}\right)dy = \left[\frac{8}{3}y^{3/2} - \frac{2}{5}y^{5/2}\right]_{0}^{4} = \frac{64}{3} - \frac{64}{5},$$
and
$$\frac{1}{32}\int_{0}^{4}\left(4y^3 - y^4\right)dy = \frac{1}{32}\left[256 - \frac{1024}{5}\right] = 8 - \frac{32}{5}.$$

Therefore
$$V = 2\pi\left[\left(\frac{64}{3} - \frac{64}{5}\right) - \left(8 - \frac{32}{5}\right)\right] = 2\pi\left(\frac{64}{3} - 8 - \frac{32}{5}\right) = 2\pi \cdot \frac{104}{15} = \frac{208\pi}{15}.$$

The volume is $\boxed{\frac{208\pi}{15}}$.
