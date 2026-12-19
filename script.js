const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	let prices=document.querySelectorAll(".price");
	let total=0;
	
	prices.forEach((cell)=>{
		total+=Number(cell.textContent);
	});
	let table=document.querySelector("table");
	let newRow=document.createElement("tr");
	let totalCell=document.createElement("td");
	totalCell.style.textAlign = "center";
	totalCell.colSpan=2;
	totalCell.textContent=total;

	newRow.appendChild(totalCell);
	table.appendChild(newRow);  
};

getSumBtn.addEventListener("click", getSum);

