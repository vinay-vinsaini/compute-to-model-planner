
const gpuData = {
  nvidia: {
    "H100 80GB": {
      memory: "80 GB HBM3",
      flops: 5.2,
      power: "700W",
      use: "Large-scale training & inference"
    },
    "A100 80GB": {
      memory: "80 GB HBM2e",
      flops: 3.5,
      power: "400W",
      use: "Enterprise AI training"
    },
    "A10": {
      memory: "24 GB GDDR6",
      flops: 1.5,
      power: "150W",
      use: "Inference & mid-size models"
    }
  },
  intel: {
    "Gaudi 2": {
      memory: "96 GB HBM2e",
      flops: 3.8,
      power: "600W",
      use: "AI training accelerator"
    }
  },
  amd: {
    "MI300X": {
      memory: "192 GB HBM3",
      flops: 5.5,
      power: "750W",
      use: "Large foundation models"
    },
    "MI250X": {
      memory: "128 GB HBM2e",
      flops: 4.0,
      power: "500W",
      use: "HPC & AI workloads"
    }
  }
};

function updateGPUModels() {
  const vendor = document.getElementById("vendor").value;
  const modelSelect = document.getElementById("gpuModel");

  modelSelect.innerHTML = '<option value="">-- Choose GPU Model --</option>';

  if (!vendor) return;

  Object.keys(gpuData[vendor]).forEach(model => {
    const option = document.createElement("option");
    option.value = model;
    option.textContent = model;
    modelSelect.appendChild(option);
  });
}

function showGPUSummary() {
  const vendor = document.getElementById("vendor").value;
  const model = document.getElementById("gpuModel").value;
  const summary = document.getElementById("gpuSummary");

  if (!vendor || !model) {
    summary.innerHTML = "<h3>GPU Summary</h3><p>Select a GPU model to see details.</p>";
    return;
  }

  const gpu = gpuData[vendor][model];

  summary.innerHTML = `
    <h3>GPU Summary</h3>
    <p><b>Model:</b> ${model}</p>
    <p><b>Memory:</b> ${gpu.memory}</p>
    <p><b>Compute:</b> ${gpu.flops} × 10¹⁸ FLOPs/day</p>
    <p><b>Power:</b> ${gpu.power}</p>
    <p><b>Best For:</b> ${gpu.use}</p>
  `;
}

function calculate() {
  const vendor = document.getElementById("vendor").value;
  const model = document.getElementById("gpuModel").value;

  if (!vendor || !model) {
    alert("Please select GPU vendor and model");
    return;
  }

  const flopsPerDay = gpuData[vendor][model].flops;
  const gpus = parseInt(document.getElementById("gpus").value);
  const days = parseInt(document.getElementById("days").value);
  const util = parseFloat(document.getElementById("util").value) / 100;

  const totalFlops = flopsPerDay * gpus * days * util * 1e18;
  const params = Math.sqrt(totalFlops / 20);
  const tokens = params * 20;

  const modelB = (params / 1e9).toFixed(2);
  const tokenB = (tokens / 1e9).toFixed(2);

  document.getElementById("output").innerHTML = `
    <h3>Results</h3>
    <p><b>Total Compute:</b> ${totalFlops.toExponential(2)} FLOPs</p>
    <p><b>Recommended Model Size:</b> ${modelB}B parameters</p>
    <p><b>Recommended Training Data:</b> ${tokenB}B tokens</p>
    <p><b>Guidance:</b> This configuration is compute-optimal based on Chinchilla scaling.</p>
  `;
}
