document.addEventListener("scroll", () => 
{
  updateOpacity("JDUC", "topic-John", 0, 1);
  updateOpacity("PDS1", "topic-Phantom", 0, 0.4);
  updateOpacity("PDS2", "topic-Phantom", 0.25, 0.65);
  updateOpacity("PDS3", "topic-Phantom", 0.55, 1);
  updateOpacity("TDL", "topic-Scene", 0, 2);
  updateOpacity("TDR", "topic-Scene", 0, 2);
});

window.addEventListener("resize", () => 
{
  updateOpacity("JDUC", "topic-John", 0, 1);
  updateOpacity("PDS1", "topic-Phantom", 0, 0.4);
  updateOpacity("PDS2", "topic-Phantom", 0.25, 0.65);
  updateOpacity("PDS3", "topic-Phantom", 0.55, 1);
  updateOpacity("TDL", "topic-Scene", 0, 1);
  updateOpacity("TDR", "topic-Scene", 0, 1);
});

function updateOpacity(img_id, item_id, bottom, top)
{
  const elem = document.getElementById(img_id);
  const attach_to = document.getElementById(item_id);
  const height = attach_to.offsetHeight;

  const rect = attach_to.getBoundingClientRect();
  const att_to_Topcoord = rect.top;

  const screenMiddleHeight = window.innerHeight/2;
  const height_2 = height*height/4;

  let dist = ((att_to_Topcoord + height*top - screenMiddleHeight)*(att_to_Topcoord + height*bottom - screenMiddleHeight))/(height_2*(top-bottom));

  let opacity = 0-(dist*3);
  opacity = Math.max(0, Math.min(1, opacity));

  elem.style.opacity = opacity;
}

document.addEventListener("DOMContentLoaded", () => {
  const trigger = document.getElementById("author-name");
  const popup = document.getElementById("author-popup");
  trigger.addEventListener("click", (e) => 
  {
    popup.classList.toggle("shown-popup");
  });
});