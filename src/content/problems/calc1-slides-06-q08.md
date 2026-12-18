---
id: "calc1-slides-06-q08"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "slides"
assessment_title: "Slides Calculus 1 - Teknik Pengintegralan"
paper_slug: "calc1-slides-06-teknik-pengintegralan"
question_number: 8
question_label: "Latihan"
points: null
language: "id"
topics:
  - "integration-techniques"
  - "indefinite-integrals"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-slides-06-q08.py"
source_files:
  - "calc_01/slides/06_teknik_pengintegralan.pdf (p. 18)"
rubric_files: []
has_diagram: false
has_illegible: false
audit_notes:
  - "Item 2: the middle term cos(6t^-1) has no elementary antiderivative, so the printed item is likely a typo. It is kept verbatim and solved with the cosine integral."
---

## Problem

Selesaikan integral tak tentu berikut

1. $$\int \sec(1-z)\tan(1-z)\,dz$$
2. $$\int \left(15t^{-2}-5t\cos(6t^{-1})+t^2\right)dt$$
3. $$\int (2+5x)\,e^{x/3}\,dx$$
4. $$\int t^7\sin\left(2t^4\right)dt$$
5. $$\int \sin^6(x)\,dx \qquad \text{(hint: gunakan rumus reduksi yang sudah diperoleh sebelumnya)}$$

## Hint

Items 1, 3 and 4 are substitutions (for item 4 use $u = 2t^4$), item 3 also requires one integration by parts, and item 5 applies the reduction formula twice.

## Solution

**1.** Let $u = 1-z$. Then $du = -dz$ and

$$\int \sec(1-z)\tan(1-z)\,dz = -\int \sec u\tan u\,du = -\sec u + C = \boxed{-\sec(1-z) + C}.$$

**2.** The first and last terms are elementary,

$$\int 15t^{-2}\,dt = -\frac{15}{t}, \qquad \int t^2\,dt = \frac{t^3}{3}.$$

For the middle term, let $u = 6t^{-1}$. Then $t = 6u^{-1}$ and $dt = -6u^{-2}\,du$, so

$$\int -5t\cos\left(6t^{-1}\right)dt = -180\int \frac{\cos u}{u^3}\,du.$$

Repeated integration by parts yields

$$-180\int \frac{\cos u}{u^3}\,du = -\frac{5}{2}t^2\cos\left(\frac{6}{t}\right) + 15t\sin\left(\frac{6}{t}\right) - 90\,\operatorname{Ci}\left(\frac{6}{t}\right),$$

where $\operatorname{Ci}$ is the cosine integral. The complete answer is

$$\boxed{\frac{t^3}{3} - \frac{15}{t} - \frac{5}{2}t^2\cos\left(\frac{6}{t}\right) + 15t\sin\left(\frac{6}{t}\right) - 90\,\operatorname{Ci}\left(\frac{6}{t}\right) + C}.$$

The printed middle term has no elementary antiderivative, which suggests a typo for a simpler expression.

**3.** Integration by parts with $u = 2+5x$ and $dv = e^{x/3}dx$ yields $du = 5\,dx$ and $v = 3e^{x/3}$, so

$$\int (2+5x)e^{x/3}\,dx = 3(2+5x)e^{x/3} - 15\int e^{x/3}\,dx = 3(2+5x)e^{x/3} - 45e^{x/3} + C = \boxed{(15x-39)e^{x/3} + C}.$$

**4.** Let $u = 2t^4$. Then $du = 8t^3\,dt$ and $t^7\,dt = t^4\cdot t^3\,dt = \dfrac{u}{2}\cdot\dfrac{du}{8}$, so

$$\int t^7\sin\left(2t^4\right)dt = \frac{1}{16}\int u\sin u\,du = \frac{1}{16}\left(-u\cos u + \sin u\right) + C = \boxed{-\frac{t^4}{8}\cos\left(2t^4\right) + \frac{1}{16}\sin\left(2t^4\right) + C}.$$

**5.** The reduction formula is $\displaystyle\int\sin^n x\,dx = -\frac{\sin^{n-1}x\cos x}{n} + \frac{n-1}{n}\int\sin^{n-2}x\,dx$. With $\displaystyle\int\sin^2 x\,dx = \frac{x}{2} - \frac{\sin x\cos x}{2}$,

$$\int \sin^4 x\,dx = -\frac{\sin^3 x\cos x}{4} + \frac{3}{4}\left(\frac{x}{2} - \frac{\sin x\cos x}{2}\right) = -\frac{\sin^3 x\cos x}{4} - \frac{3\sin x\cos x}{8} + \frac{3x}{8},$$

and then

$$\int \sin^6 x\,dx = -\frac{\sin^5 x\cos x}{6} + \frac{5}{6}\int\sin^4 x\,dx = \boxed{-\frac{\sin^5 x\cos x}{6} - \frac{5\sin^3 x\cos x}{24} - \frac{5\sin x\cos x}{16} + \frac{5x}{16} + C}.$$
