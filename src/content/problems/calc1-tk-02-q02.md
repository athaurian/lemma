---
id: "calc1-tk-02-q02"
course: "calc1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "worksheet"
assessment_title: "Tugas Kelompok 2 Kalkulus 1"
paper_slug: "calc1-tk-02"
question_number: 2
question_label: "Topik 2"
points: null
language: "id"
topics:
  - "integral-applications"
  - "derivatives"
difficulty: 2
question_format: "open"
verification: "computed-verified"
verification_script: "pipeline/verify/calc1-tk-02-q02.py"
source_files:
  - "calc_01/assignments/tk_02.pdf (p. 3)"
rubric_files: []
has_diagram: false
has_illegible: false
---

## Problem

Seorang insinyur diminta untuk merancang sebuah seluncuran yang akan dipasang pada suatu taman bermain yang sedang viral di tengah kota. Lintasan dari seluncuran tersebut menghubungkan titik awal $A = (0, 4)$ dengan titik akhir $B = (4, 0)$. Untuk alasan keamanan dan kenyamanan, lintasan dirancang mengikuti fungsi

$$y = f(x) = 4 - x + \frac{k}{4}\,x(4 - x)$$

Dengan $0 \le x \le 4$ dan $k \ge 0$. Parameter $k$ menentukan kelengkungan lintasan. Semakin besar nilai $k$, semakin tinggi lintasan di bagian tengah.

a. Tunjukkan bahwa kurva selalu melewati titik $A$ dan $B$, untuk setiap nilai $k$.

b. Hitung luas daerah yang dibatasi oleh lintasan dan sumbu-$x$ sebagai fungsi dari $k$.

c. Jika luas daerah di bawah lintasan adalah 12 satuan luas, tentukan nilai parameter $k$.

d. Hitung panjang lintasan untuk nilai $k$ yang diperoleh pada soal (c).

## Hint

Evaluate $f$ at $x = 0$ and $x = 4$ for part (a). The area splits into two elementary integrals, and the arc length uses $L = \int_0^4\sqrt{1+(f'(x))^2}\,dx$ with a substitution after $k$ is fixed.

## Solution

**a. Endpoints for every $k$.**

$$f(0) = 4 - 0 + \frac{k}{4}\cdot 0\cdot 4 = 4, \qquad f(4) = 4 - 4 + \frac{k}{4}\cdot 4\cdot 0 = 0.$$

So the graph passes through $A = (0,4)$ and $B = (4,0)$ independently of $k$.

**b. Area as a function of $k$.**

$$A(k) = \int_0^4\left(4-x+\frac{k}{4}x(4-x)\right)dx = \int_0^4(4-x)\,dx + \frac{k}{4}\int_0^4(4x-x^2)\,dx.$$

The first integral is $\left[4x-\frac{x^2}{2}\right]_0^4 = 8$, and the second is $\left[2x^2-\frac{x^3}{3}\right]_0^4 = \frac{32}{3}$, giving

$$A(k) = \boxed{8 + \frac{8k}{3}}.$$

**c. The $k$ with area 12.**

$$8 + \frac{8k}{3} = 12 \iff \frac{8k}{3} = 4 \iff k = \boxed{\frac{3}{2}}.$$

**d. Arc length for $k = \dfrac{3}{2}$.**

With $k = \dfrac{3}{2}$,

$$f(x) = 4 - x + \frac{3}{8}x(4-x) = 4 + \frac{x}{2} - \frac{3x^2}{8}, \qquad f'(x) = \frac{1}{2} - \frac{3x}{4}.$$

$$L = \int_0^4\sqrt{1+\left(\frac{1}{2}-\frac{3x}{4}\right)^2}\,dx.$$

Substitute $u = \dfrac{1}{2}-\dfrac{3x}{4}$, so $dx = -\dfrac{4}{3}\,du$ and $u$ runs from $\dfrac{1}{2}$ to $-\dfrac{5}{2}$:

$$L = \frac{4}{3}\int_{-5/2}^{1/2}\sqrt{1+u^2}\,du = \frac{4}{3}\left[\frac{u}{2}\sqrt{1+u^2}+\frac{1}{2}\ln\left(u+\sqrt{1+u^2}\right)\right]_{-5/2}^{1/2}.$$

At $u = \dfrac{1}{2}$ the bracket equals $\dfrac{\sqrt{5}}{8}+\dfrac{1}{2}\ln\dfrac{1+\sqrt{5}}{2}$, and at $u = -\dfrac{5}{2}$ it equals $-\dfrac{5\sqrt{29}}{8}+\dfrac{1}{2}\ln\dfrac{\sqrt{29}-5}{2}$, so

$$L = \boxed{\frac{4}{3}\left[\frac{\sqrt{5}+5\sqrt{29}}{8}+\frac{1}{2}\ln\frac{1+\sqrt{5}}{\sqrt{29}-5}\right]} \approx 6.2793.$$

The slide path is about $6.2793$ units long.
