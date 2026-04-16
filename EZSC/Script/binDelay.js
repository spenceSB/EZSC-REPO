function DelayTest()
{
  let randNum = getRandomNumber(200, 1000);
  Log.Message("Delayed: " + randNum)
  
  let genURL = "https://httpbin.org/delay/" + randNum
  Log.Message(genURL)
  
  Browsers.Item(btChrome).Navigate(genURL);
  let browser = Aliases.browser;
  let page = browser.pageDelay;
  
  page.Wait();
  page.textnode.Click();
  
  aqObject.CheckProperty(Aliases.browser.pageDelay.FindElement("pre[contains(text(), '\"args\": {},')]"), "contentText", cmpContains, genURL, false);
}

function getRandomNumber(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
