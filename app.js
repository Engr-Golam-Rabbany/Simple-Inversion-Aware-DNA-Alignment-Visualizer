"use strict";

function needlemanWunsch(a, b, match = 2, mismatch = -1, gap = -2) {
  const n = a.length;
  const m = b.length;
  const dp = Array.from({ length: n + 1 }, () => Array(m + 1).fill(0));
  const move = Array.from({ length: n + 1 }, () => Array(m + 1).fill(null));

  for (let i = 1; i <= n; i++) {
    dp[i][0] = dp[i - 1][0] + gap;
    move[i][0] = "U";
  }
  for (let j = 1; j <= m; j++) {
    dp[0][j] = dp[0][j - 1] + gap;
    move[0][j] = "L";
  }

  for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= m; j++) {
      const diagonal = dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? match : mismatch);
      const up = dp[i - 1][j] + gap;
      const left = dp[i][j - 1] + gap;
      const best = Math.max(diagonal, up, left);
      dp[i][j] = best;
      move[i][j] = best === diagonal ? "D" : best === up ? "U" : "L";
    }
  }

  const x = [];
  const y = [];
  let i = n;
  let j = m;
  while (i > 0 || j > 0) {
    const mv = move[i][j];
    if (mv === "D") {
      x.push(a[i - 1]); y.push(b[j - 1]); i--; j--;
    } else if (mv === "U") {
      x.push(a[i - 1]); y.push("-"); i--;
    } else {
      x.push("-"); y.push(b[j - 1]); j--;
    }
  }

  const alignedA = x.reverse().join("");
  const alignedB = y.reverse().join("");
  let matches = 0;
  for (let k = 0; k < alignedA.length; k++) {
    if (alignedA[k] === alignedB[k]) matches++;
  }
  const identity = alignedA.length ? (100 * matches / alignedA.length) : 0;
  return { a: alignedA, b: alignedB, score: dp[n][m], identity };
}

function reverseComplement(s) {
  const map = { A: "T", C: "G", G: "C", T: "A" };
  return s.split("").reverse().map(ch => map[ch]).join("");
}

function inversionAwareAlign(reference, query, minBlock = 4) {
  const baseline = needlemanWunsch(reference, query);
  let best = {
    score: baseline.score,
    candidate: query,
    block: null,
    result: baseline
  };

  for (let i = 0; i < query.length; i++) {
    for (let j = i + minBlock; j <= query.length; j++) {
      const candidate = query.slice(0, i) + reverseComplement(query.slice(i, j)) + query.slice(j);
      const result = needlemanWunsch(reference, candidate);
      if (result.score > best.score) {
        best = { score: result.score, candidate, block: [i, j], result };
      }
    }
  }
  return { baseline, best };
}

function alignmentText(result) {
  const marks = [...result.a].map((ch, idx) => ch === result.b[idx] ? "|" : " ").join("");
  return `Reference : ${result.a}\n            ${marks}\nQuery     : ${result.b}`;
}

function cleanDNA(value) {
  return value.toUpperCase().replace(/\s+/g, "");
}

function validateDNA(value) {
  return value.length > 0 && /^[ACGT]+$/.test(value);
}

function runAnalysis() {
  const reference = cleanDNA(document.getElementById("reference").value);
  const query = cleanDNA(document.getElementById("query").value);
  const minBlock = Number(document.getElementById("minBlock").value);
  const error = document.getElementById("error");

  if (!validateDNA(reference) || !validateDNA(query)) {
    error.textContent = "Please use non-empty DNA strings containing only A, C, G and T.";
    error.classList.remove("hidden");
    document.getElementById("results").classList.add("hidden");
    return;
  }
  if (!Number.isInteger(minBlock) || minBlock < 2 || minBlock > query.length) {
    error.textContent = `Minimum block length must be an integer between 2 and ${query.length}.`;
    error.classList.remove("hidden");
    document.getElementById("results").classList.add("hidden");
    return;
  }

  error.classList.add("hidden");
  const { baseline, best } = inversionAwareAlign(reference, query, minBlock);

  document.getElementById("beforeScore").textContent = baseline.score;
  document.getElementById("beforeIdentity").textContent = `${baseline.identity.toFixed(1)}%`;
  document.getElementById("beforeAlignment").textContent = alignmentText(baseline);

  document.getElementById("afterScore").textContent = best.result.score;
  document.getElementById("afterIdentity").textContent = `${best.result.identity.toFixed(1)}%`;
  document.getElementById("afterAlignment").textContent = alignmentText(best.result);
  document.getElementById("correctedQuery").textContent = best.candidate;
  document.getElementById("scoreDelta").textContent = `${best.result.score - baseline.score >= 0 ? "+" : ""}${best.result.score - baseline.score}`;
  document.getElementById("detectedBlock").textContent = best.block
    ? `${best.block[0]} to ${best.block[1]} (0-based, end-exclusive)`
    : "No improving inversion found";

  document.getElementById("results").classList.remove("hidden");
}

function resetDemo() {
  document.getElementById("reference").value = "ACGTTGCAAGTCCGTA";
  document.getElementById("query").value = "ACGTCTTGCATCCGTA";
  document.getElementById("minBlock").value = "4";
  document.getElementById("error").classList.add("hidden");
  document.getElementById("results").classList.add("hidden");
}

document.getElementById("analyzeBtn").addEventListener("click", runAnalysis);
document.getElementById("resetBtn").addEventListener("click", resetDemo);
