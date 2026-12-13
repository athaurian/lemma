---
id: "calc1-quiz-07-b-q03"
course: "calc1"
academic_year: "2025/2026"
term: "Odd"
assessment_type: "quiz"
assessment_title: "Kuis 7 Kalkulus 1 (Kode B, 14 Nov 2025)"
paper_slug: "calc1-quiz-07-b"
question_number: 3
question_label: "3"
points: 40
language: "id"
topics:
  - "definite-integrals"
  - "integration-techniques"
difficulty: 3
question_format: "open"
verification: "rubric-verified"
source_files:
  - "calc_01/quizzes/kuis_07_kode_b.pdf (p. 5)"
rubric_files:
  - "calc_01/quizzes/kuis_07_kode_b.pdf (pp. 5-8)"
has_diagram: false
has_illegible: false
audit_notes:
  - "The source PDF is the combined solution and rubric document (titled Solusi Kuis 7 Kalkulus 1, dated 14 Nov 2025), so the statement and the official rubric come from the same file."
  - "The dispatched rubric file solusi_rubrik_kuis_7_kode_b.pdf covers a different Quiz 7 paper (dated 20 Nov 2026, different problems) and was not used."
  - "Academic year and term inferred from the printed date 14 Nov 2025. The paper prints no academic year."
  - "The piecewise definition of f is an embedded raster image. It was reconstructed from the image and cross-checked against the official solution, which splits the integral into [0,1] and [1,2] and uses the same two formulas. The conditions read x <= 1 and x > 1."
  - "Radical signs in this PDF are vector drawings rather than text glyphs, so the text layer drops them. The square root in the second formula was confirmed from the image (fraction bar plus a separate radical overbar and tick) and from the official solution's radical drawing."
---

## Problem

3. [40 poin] Hitung $\int_0^2 f(x)\,dx$ jika diketahui

$$f(x) = \begin{cases} (x+1)e^{x+1}, & x \le 1 \\ \dfrac{1}{\sqrt{4-x^2}}, & x > 1 \end{cases}$$

## Hint

Split the integral at $x = 1$ because $f$ changes formula there. On $[0,1]$ substitute $p = x+1$ and integrate by parts, and on $[1,2]$ use $x = 2\sin t$. The second integral is improper at $x = 2$ but converges.

## Solution

Split at $x = 1$:

$$\int_0^2 f(x)\,dx = \int_0^1 (x+1)e^{x+1}\,dx + \int_1^2 \frac{1}{\sqrt{4-x^2}}\,dx.$$

**Left integral.** Substitute $p = x+1$, $dp = dx$. The bounds $x = 0$ and $x = 1$ become $p = 1$ and $p = 2$:

$$\int_0^1 (x+1)e^{x+1}\,dx = \int_1^2 p\,e^p\,dp.$$

Integrating by parts with $u = p$, $du = dp$ and $dv = e^p\,dp$, $v = e^p$,

$$\int_1^2 p\,e^p\,dp = \left[p\,e^p\right]_1^2 - \int_1^2 e^p\,dp = \left[p\,e^p\right]_1^2 - \left[e^p\right]_1^2 = (2e^2 - e) - (e^2 - e) = e^2.$$

**Right integral.** Substitute $x = 2\sin t$, $dx = 2\cos t\,dt$. The bounds become $t = \pi/6$ (from $1 = 2\sin t$) and $t = \pi/2$ (from $2 = 2\sin t$). Since $\cos t \ge 0$ on $[\pi/6, \pi/2]$,

$$\int_1^2 \frac{1}{\sqrt{4-x^2}}\,dx = \int_{\pi/6}^{\pi/2} \frac{2\cos t}{\sqrt{4-4\sin^2 t}}\,dt = \int_{\pi/6}^{\pi/2} \frac{2\cos t}{2\cos t}\,dt = \int_{\pi/6}^{\pi/2} dt = \left[t\right]_{\pi/6}^{\pi/2} = \frac{\pi}{2} - \frac{\pi}{6} = \frac{\pi}{3}.$$

The integrand blows up as $x \to 2^-$, but the transformed integral is bounded, so the improper integral converges.

Adding the two pieces,

$$\int_0^2 f(x)\,dx = \boxed{e^2 + \frac{\pi}{3}}.$$

## Rubric Notes

Official solution (from the source document, math in KaTeX):

Pecah integral jadi 2 interval:

$$\int_0^2 f(x)\,dx = \int_0^1 f(x)\,dx + \int_1^2 f(x)\,dx.$$

Untuk yang kiri:

$$\int_0^1 f(x)\,dx = \int_0^1 (x+1)e^{x+1}\,dx.$$

Substitusi dulu dengan $p = x+1$, $dp = dx$:

$$\int_0^1 (x+1)e^{x+1}\,dx = \int_1^2 p\,e^p\,dp.$$

Menggunakan pengintegralan parsial, misal $u = p$ sehingga $du = dp$, misal $dv = e^p\,dp$ sehingga $v = e^p$:

$$\int_1^2 p\,e^p\,dp = \left[p\,e^p\right]_1^2 - \int_1^2 e^p\,dp = \left[p\,e^p\right]_1^2 - \left[e^p\right]_1^2 = \left[(2e^2 - 1e) - (e^2 - e)\right] = \left[2e^2 - e - e^2 + e\right] = e^2.$$

Untuk yang kanan:

$$\int_1^2 f(x)\,dx = \int_1^2 \frac{1}{\sqrt{4-x^2}}\,dx.$$

Menggunakan substitusi trigonometri (bisa juga menggunakan lookup table). $x = 2\sin t$ sehingga $dx = 2\cos t\,dt$. Untuk interval bawah, $1 = 2\sin t \Rightarrow \sin t = 1/2$, maka $t = \pi/6$. Untuk interval atas, $2 = 2\sin t \Rightarrow \sin t = 1$, maka $t = \pi/2$.

$$\int_1^2 \frac{1}{\sqrt{4-x^2}}\,dx = \int_{\pi/6}^{\pi/2} \frac{1}{\sqrt{4-4\sin^2 t}}\,2\cos t\,dt = \int_{\pi/6}^{\pi/2} \frac{1}{\sqrt{4(1-\sin^2 t)}}\,2\cos t\,dt$$

$$= \int_{\pi/6}^{\pi/2} \frac{1}{2\cos t}\,2\cos t\,dt = \int_{\pi/6}^{\pi/2} 1\,dt = \left[t\right]_{\pi/6}^{\pi/2} = \frac{\pi}{2} - \frac{\pi}{6} = \frac{\pi}{3}.$$

Sehingga penjumlahan integral kiri dan kanan:

$$\int_0^2 f(x)\,dx = \int_0^1 (x+1)e^{x+1}\,dx + \int_1^2 \frac{1}{\sqrt{4-x^2}}\,dx = e^2 + \frac{\pi}{3}.$$

Grading breakdown (verbatim, Indonesian):

- **Pecahan interval**
  - Max 6 poin jika pemilihan interval tepat yakni [0,1] dan [1,2] serta fungsi yang dipakai di masing-masing interval tepat
  - 4 poin jika pemilihan interval tepat tapi fungsi yang dipilih tertukar di masing-masing interval
  - 3 poin jika pemilihan interval salah tapi pemilihan fungsi tepat (kiri kanan tepat)
- **Integral interval kiri**
  - Substitusi:
    - Max 6 poin jika melakukan substitusi dengan tepat dan mengubah interval dengan tepat
    - 4 poin jika substitusi x dan interval dengan benar tapi tidak mengubah nilai dx
    - 2 poin jika substitusi dengan benar tapi tidak mengubah nilai interval
  - Rumus Parsial:
    - Max 6 poin jika memilih u dan v dengan tepat dan rumus hasil parsial tepat
    - 3 poin jika pemilihan u dan v benar tapi hasil transformasi parsial tidak tepat
  - Hasil integral dengan nilai interval:
    - Max 5 poin jika hasil integral benar dan ketika dimasukkan nilai interval tepat
    - 3.5 poin jika integral benar tapi salah hitung ketika memasuki nilai interval
    - 3 poin jika integral benar tapi tidak memasukan nilai interval
    - 1.5 poin jika hasil integral salah tapi ketika dimasukkan nilai interval sesuai
    - 1 poin jika hasil integral salah dan salah memasukan nilai interval
- **Integral interval kanan**
  - Jika menggunakan Substitusi trigonometri:
    - Pemilihan substitusi:
      - Max 6 poin jika benar memilih x = 2 sin t dan interval disubstitusi dengan benar
      - 4 poin jika benar memilih nilai x tapi tidak mengubah nilai interval
      - 3 poin jika salah memilih substitusi (misal 2 cos t) tapi interval nya sesuai
      - 1.5 poin jika salah memilih substitusi dan juga tidak ubah nilai interval
    - Transformasi bentuk fungsi:
      - Max 6 poin jika berhasil mengubah bentuk ke 1 dt
      - 4 poin jika penyebut sudah diubah ke 2cos t tapi lupa ubah dx ke dt
      - 2 poin jika tidak berhasil mengubah bentuk penyebut jadi 2cos t
    - Hasil integral dengan nilai interval:
      - Max 5 poin jika hasil integral benar yakni t dan memasukan nilai interval dengan benar
      - 3.5 poin jika integral benar tapi salah hitung ketika memasuki nilai interval
      - 3 poin jika integral benar tapi tidak memasukan nilai interval
  - Jika menggunakan lookup table:
    - Pemilihan rumus:
      - Max 6 poin jika benar mengidentifikasi 4 sebagai $a^2$ dan memilih a sebagai 2
      - 3 poin jika salah memilih nilai a
    - Transformasi bentuk fungsi:
      - Max 6 poin jika benar mengikuti rumus yakni jadi arcsin(x/a)
      - 4 poin jika benar arcsin tapi bukan x/a (misal malah a/x)
      - 3 poin jika salah menggunakan rumus integral (misal malah arctan atau arcsec)
    - Hasil integral dengan nilai interval:
      - Max 5 poin jika benar menghitung arcsin dengan benar dan hasil pengurangan benar
      - 3.5 poin jika perhitungan arcsin benar tapi salah hitung pengurangan
      - 2 poin jika perhitungan arcsin salah

The official final answers were re-checked with SymPy: $\int_0^1 (x+1)e^{x+1}\,dx = e^2$ and $\int_1^2 \frac{1}{\sqrt{4-x^2}}\,dx = \frac{\pi}{3}$.
