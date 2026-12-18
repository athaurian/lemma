---
id: "dm1-notes-mcs-mit-c0613-q12"
course: "dm1"
academic_year: "Unknown"
term: "Unknown"
assessment_type: "textbook"
assessment_title: "MCS, Mathematics for Computer Science (2018) - Chapter 14 Exercises"
paper_slug: "mcs-ch14"
question_number: 12
question_label: "14.12"
points: null
language: "en"
topics:
  - "functions-and-sequences"
  - "proof-methods"
  - "mathematical-induction"
difficulty: 3
question_format: "open"
verification: "self-derived"
verification_script: null
source_files:
  - "md_01/refs/mcs_mit.pdf (pp. 649-650)"
has_diagram: false
---

## Problem

An explorer is trying to reach the Holy Grail, which she believes is located in a desert shrine $d$ days walk from the nearest oasis. In the desert heat, the explorer must drink continuously. She can carry at most 1 gallon of water, which is enough for 1 day. However, she is free to make multiple trips carrying up to a gallon each time to create water caches out in the desert.

For example, if the shrine were $2/3$ of a day's walk into the desert, then she could recover the Holy Grail after two days using the following strategy. She leaves the oasis with 1 gallon of water, travels $1/3$ day into the desert, caches $1/3$ gallon, and then walks back to the oasis---arriving just as her water supply runs out. Then she picks up another gallon of water at the oasis, walks $1/3$ day into the desert, tops off her water supply by taking the $1/3$ gallon in her cache, walks the remaining $1/3$ day to the shrine, grabs the Holy Grail, and then walks for $2/3$ of a day back to the oasis---again arriving with no water to spare.

But what if the shrine were located farther away?

(a) What is the most distant point that the explorer can reach and then return to the oasis, with no water precached in the desert, if she takes a total of only 1 gallon from the oasis?

(b) What is the most distant point the explorer can reach and still return to the oasis if she takes a total of only 2 gallons from the oasis? No proof is required; just do the best you can.

(c) The explorer will travel using a recursive strategy to go far into the desert and back, drawing a total of $n$ gallons of water from the oasis. Her strategy is to build up a cache of $n-1$ gallons, plus enough to get home, a certain fraction of a day's distance into the desert. On the last delivery to the cache, instead of returning home, she proceeds recursively with her $n-1$ gallon strategy to go farther into the desert and return to the cache. At this point, the cache has just enough water left to get her home.

Prove that with $n$ gallons of water, this strategy will get her $H_n/2$ days into the desert and back, where $H_n$ is the $n$th Harmonic number:

$$H_n \coloneqq \frac11 + \frac12 + \frac13 + \cdots + \frac1n.$$

Conclude that she can reach the shrine, however far it is from the oasis.

(d) Suppose that the shrine is $d=10$ days walk into the desert. Use the asymptotic approximation $H_n \sim \ln n$ to show that it will take more than a million years for the explorer to recover the Holy Grail.

## Hint

(a) A round trip of distance $d$ needs $2d$ gallons. (b) Cache half a gallon a quarter-day out, then refill there. (c) Induct on $n$: moving $n$ gallons to a cache at distance $x$ costs $(2n-1)x$ gallons of walking, and the cache must end with $n-1$ gallons plus $x$ for the trip home. (d) Each day of walking consumes at most a gallon, and $H_n \sim \ln n$.

## Solution

(a) With one gallon and no cache, she can walk out and back a total of one day, so the furthest point is $d = \boxed{1/2}$ day.

(b) With two gallons the answer is $\boxed{3/4}$ day, achieved as follows.

- First trip: walk $1/4$ day out, cache $1/2$ gallon, return.
- Second trip: walk to the cache, top off to a full gallon, walk to $3/4$ day, return to the cache, and use the remaining $1/4$ gallon to get home.

No strategy with two gallons can do better, since reaching $d$ and returning needs at least $2d$ days of walking plus the ferry trips.

(c) Claim: with $n$ gallons she reaches $D_n = H_n/2$ and returns. Proof by induction on $n$. For $n=1$, $D_1 = 1/2$ by (a).

For the induction step, choose the cache at distance $x = \frac{1}{2n}$. She ferries all $n$ gallons to the cache. This takes $n$ outward trips and $n-1$ return trips, each of length $x$, so the water consumed is $(2n-1)x = \frac{2n-1}{2n}$. The cache then contains

$$n - \frac{2n-1}{2n} = n - 1 + \frac{1}{2n} = (n-1) + x$$

gallons: $n-1$ for the recursive trip and $x$ to get home. By induction she can use the $n-1$ gallons to reach $D_{n-1}$ farther and return to the cache, then spend the last $x$ gallons to walk home. The total distance is

$$x + D_{n-1} = \frac{1}{2n} + \frac{H_{n-1}}{2} = \frac{H_n}{2} = D_n.$$

Since $H_n \to \infty$, for any shrine distance $d$ there is an $n$ with $H_n/2 \ge d$.

(d) The shrine is $d=10$, so she needs $H_n \ge 20$. From $H_n \sim \ln n$, $\ln n \approx 20$, that is, $n \approx e^{20} \approx 4.85 \times 10^8$. Every day of walking consumes at most one gallon and she draws $n$ gallons in total, so she walks at least about $n$ days,

$$e^{20}\ \text{days} \approx \frac{4.85\times 10^8}{365.25}\ \text{years} \approx 1.33\times 10^6\ \text{years} > 10^6\ \text{years}.$$

(With the sharper estimate $H_n \approx \ln n + \gamma$, where $\gamma \approx 0.577$ is Euler's constant, the threshold is about $2.7\times10^8$ days, or roughly $7.5\times10^5$ years. The million-year conclusion is an order-of-magnitude statement obtained from the crude approximation $H_n \sim \ln n$ that the exercise prescribes.)
