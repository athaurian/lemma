---
id: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q086"
course: "calc2"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "Varberg Calculus - Section 5.5, Problem Set 5.5"
paper_slug: "calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-ps55"
question_number: 24
question_label: "24"
language: "en"
topics:
  - "derivative-and-integral-review"
difficulty: 3
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc2-notes-kalkulus2-dale-varberg-edwin-j-purcell-steven-e-rigdon-calculus-9th-edition-prentice-hall-2006-c0301-q086.py"
source_files:
  - "npc-guide/semester-2/Kalku2/(Materi-Jadwal)/KALKULUS2 - Dale Varberg, Edwin J. Purcell, Steven E. Rigdon. Calculus, 9th Edition, Prentice Hall, 2006.pdf (p. 316)"
rubric_files: []
has_diagram: false
audit_notes:
  - "The book prints a calculator/computer badge next to the number."
---

## Problem

Center City has just built a new water tower (Figure 18). Its main elements consist of a spherical tank having an inner radius of 10 feet, and a 30-foot-long filler pipe. The cylindrical filler pipe has inner diameter 1 foot. Assume that water is pumped from ground level up through the pipe into the tank. How much work is done in filling the pipe and the tank with water?

## Hint

Treat the pipe (radius $\frac{1}{2}$ foot, height 30) and the sphere (center 40 feet up, radius 10) separately, lifting every slice from ground level to its final height.

## Solution

For the pipe, a slice at height $y$, $0 \le y \le 30$, has volume $\frac{\pi}{4}dy$ and is lifted $y$ feet, so

$$W_{\text{pipe}} = 62.4\cdot\frac{\pi}{4}\int_0^{30} y\,dy = 15.6\pi(450) = 7020\pi.$$

For the spherical tank, a slice at height $y$, $30 \le y \le 50$, has radius $\sqrt{100-(y-40)^2}$, so

$$W_{\text{tank}} = 62.4\pi\int_{30}^{50}\left[100-(y-40)^2\right]y\,dy.$$

With $u = y-40$,

$$\int_{-10}^{10}(100-u^2)(40+u)\,du = 40\int_{-10}^{10}(100-u^2)\,du = 40\cdot\frac{4000}{3} = \frac{160{,}000}{3},$$

because the term $u(100-u^2)$ is odd. Therefore $W_{\text{tank}} = 3{,}328{,}000\pi$. The total work is

$$W = 7020\pi+3{,}328{,}000\pi = 3{,}335{,}020\pi \approx 10{,}477{,}274\ \text{ft-lb}.$$

\boxed{3{,}335{,}020\pi \approx 1.048\times 10^7\ \text{ft-lb}}
