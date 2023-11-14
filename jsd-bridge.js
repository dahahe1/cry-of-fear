/*
 * jsDelivr bridge.
 *
 * jsDelivr serves a GitHub repo only while one commit holds at most 50 MB, and
 * only files under 20 MB. jsd_mirror.py therefore spreads a game over several
 * orphan commits ("shards") and splits big files into numbered pieces. This
 * script runs first on every page of the game and maps each request for a
 * file of the original folder layout to the shard that really holds it:
 * fetch, XMLHttpRequest, media/script/image src, workers and page navigation.
 *
 * The page is loaded with <base href> pointing at the home shard, so every
 * relative URL of the game resolves to <prefix>@<home>/<path>. A path that
 * the manifest lists elsewhere is sent there; a split file is downloaded
 * piece by piece and handed over as one stream.
 */
(function () {
  'use strict';
  if (window.__jsdBridge) return;

  var M = {"refs":[null,"0e2eea686da3434ffc88e57989152d8df7390f72","5f7bd7c2e70d220f1327394e910f2d787fc14743","96de061ccda7bbacd3822905e0ccd2f2cff3e87b","5f64c6ecebe91bc90a7b11eefe2a029f4c4977f2","a316164425456b1ac7913bc1d67509a3f35bda97","ba4b5fc3ebf353b6843f1ccc98618d6efe84eaf6","dc80ff3d8f420e9f023fcf424cb5b2c1c201db3a","775a30bece6ddeae766de4a0b9f3d4196ebad720","08733c4816bc5c60595b8d8137a68e90a95f9a19","902726211a6141905d0ebce0ec0ee2afcc5451c8","06dfb2fa112d62434c7dfbb35440ab2574cdcc4c","190f6a791544fe7bf4eadf7c3a7e6762652053ed","5328dce64172805be891b51b4958418f0e8ae4f8","d154645e321677ffd60872cc77b327f5f7f8b668","bafd979ea9f032531b763a711b95d450c7cb7240","278630277be449bd0ea9d983240070414406a809","56bb67a2e7893dea5bc9709b99c41eb9a9e18ccc","bb920a3266a3452fdafb93ab26b4acf3c5ba73dc","d39bdaa596ffe5a2aacb84fab022721332f7c5c6","4e1fc6bafddf75d841a414f0f073e113994fa9ed","bde4e3a3d58928dc0b60a156cdc42847a63be7e4","3f3a5b392884f2b18c1fec8ed7c8be61739f9b46","83309dea61db50761b177311fe71c7b949698a9f","1245aeeafd84767617447a44be6c03c76c005025","75925da229e12b5545aba57bd64f557704764de0","d988594408322379680e5bff47c3fe8002438f66","d01a78b46c37d3857ebb60cefbd99f152db3cc26","e67fd58160490bf08e30b6e075cf39a1bea48a38","24c8b410e3defeac0e2a1bbc6bbe991b8096a3c9","d73a3960ad3bf60d3e0d5cbe7f62f5bf9dff3d0a","2513b17db861dfe5f65de21c5147a842368d2183","6296048460811b29796bf39a19f0b74f76d2c44e","938d96ccc898ccbccba4ffc1a413a396c11122b9","acdbce7b1572abaf6cd24ef1defbe3fd83bcd0d1","67a2edb9d20ce9412aeb37d7e9274965f87b37c5","86b5a1b9c0a5a64dc0933d99955228f2335a99ed","190103307a77e5cd455aeaa343c38c55cdcf3ea9","6e4465444240eaa6b71780fb1bf63da2edf5942d","cf8d3cb670fa9d0e4c37d7e434434e8514cdccbc","6bc854007e0ca61a79254811b739ff9552445f1b","d98c81f58ad5d6ac9d82749d4510f27c7731ed76","2b609efae96b3860d75ae2f8fa39c404e93d2388","f321afb15595db19529592d1b0f9ce426a5a3214","b2ae0b54e47c66857ae37347a9c8c2fc6ace77ca","6ab878d9bd2c0bd68460b0401a776fcfa70d3830","00b29d47b8c2e2977fe429ff02a1abd817265ab6","1ec492f54ce910782a5f49a4744e58f7e139027b","e88866c13d00d9d3bff89de123c1682667e679b7","62deaebe78ecf0276291c09f719caaff91fd67c7","99cb5fda83726c64fa8ec875085d25e600a1e8a7","da60d9b34de17c5cf30fff30ce1e6fea6a2adb15","a1cae391d582d64a9bf0fe62878662ab5a534ef9","148ed278ff64d7af3d2edead8c30ccd55961f48d","f8c8edab67455fc5e4dc60890886b95b933f913e","7d9ee95b16ba002dbcebdbddb8312d59ceb72c4d","c76c078f0536b2859cc709c8a8876d4319416e4a","83d0fc63f74d7b8687dabae791eaf927d323e8eb","61e8e5d82718b84a96bde15395c0e61720e76675","76b3ba1d45df9556e6682a02bbbeb487074e162b","f7c91aac511bd058708ab4c81316f8d573213617","ba9c209ce0f04a3fc02b83ee1da0279c59bb5bff","4f8f6b60b22f09930d4809a37b17759c12e96dbd","3df9bc0d358dfeeb7176a7e4bafc3a216cc40c58","7140c5ad6379b2ef7eb6103c7b75a6c614a04014","0da6ed8e97cfdda2715b30e0adf8f4ed32b754d8","eee80cf98cc3dae4c1b59b23fb9bf2b11db79eed","5bcdaabdad06ac7121f2f65fc96ae1c4c718bf46","aad5c9706401176522663931e688768d5f9750bf","2ccd4ae8e39d543edb34aa721eb57f672fd21b44","ca9e1118092d3f16d73186191eff6d16033d736d","bfaf8935b386cc0abd9a0a917285b3b8c62f6fb9","88f43f98f00d0546093b9ca09c016ffc442ee507","ca95eb0d9d08428263be30624d59192762a21099","0d2cf7a0b10f501a323cea4b46ea512b2e3c1e62","5c27713c7d6b5c067898b3db30a20dd435e7248f","da76d79136888f7313e314c788232941500fbd32","1b9a61b26ddf3303eb572f6298f4d0cdb6baa3a3","fd51035761139607845b4c309fe6137230c5fe57","b401f2a703e865c595d70469cf6f5d566f8fc8c4","8661ea52a2d3e5de1b491ad73738f38fc4fc8ee1","239cc059fb04fd92341c3f2ca5f5cd00fcb1b52e","83b8c77bfe8a646a43defb7debc282ca3ed8d4d8","48aaf8cb81258322a7e1e16d0058b81ee8063cd1","be10350e1fe8ac9edda73dfb2edf03229977fe47","88e0733413188c234a7ed2bdf50ce9ffba6ff2cd","bbd4a1f7e4f9164c72b26247f2cc9ca56756655e","d7bde6c32ed7b83237ea05b0fbccd499e176f34c","40c9df1d4dbf877bfc429533c74b0b2b6000920a","3413a97fb7dbe768021176ef3c5eb73247dc7705","90484618929354f189de4618cd65d45136f4ab2d","2ebb6d91b4b32a644b31b510ac2c388cd19eda8d","697213136535eac3cd7473fc8bc1a431bda8a934","b115bd10f01831d9378be6e50605f978539efd28","7c0686fec345efc7b04205b20de343eef3245c65","a50330a41b5c58df7c3edbc26d8f9c5c99e68784","c4a1a63b9c64abd5fd2b56fb291c3e73b096be1f","fd9981af4d1acf9f883777fa1bfef4d4f361d2dc","88c8eb1898d530ac59ff752e3a8c3b5330ee0734","019e16d5a4b5637fe56099b8ec269e9aa135a5cc","f5322f498c67ce450195ccbfb5a30a7f35ce60c7","4b16f2dd7f8f9323ab10e0b9d93d2da43cf69a73","0dac52274455f4907b8e7439c6b446310b81e0bf","679c984b9157d30787a65c40e51d35888e496a3d","6106310089208ecf1ef492471b82df1d77a7993f","534f971c02d4857323a13d66b232f84ea759e3e2","ea641653aeb6298099282f4296e398ec0f5c0c17","96b3313f1b26486af1a0e00adaf3d27440408f71","5033dbcebb562368822a5768db217c9adb46dfd5","6772aa45cb331e711d8c3b65109c6d592d13c1ad","7d801e0eb97218ae2037044a801b81b02150ebb1","3ac0e71b172efb68fa1142a4278bd6e10dd46110","56f123328f90a0cbb60eb9ff7c7feb09ca04d104","f0e7ff173a66c2901293945c239ff9b8e3c8a247","926f087a0fea234680bf34bf1bbd416d1357a9c7","f09db4c215a675f809ce536743f3e319c869bce4","215bce21e578c5a0959e72fd7c4cb882420741b4"],"files":{"cof-assets/cof-00441f57639927aebdeca11a.data":1,"cof-assets/cof-0118d465a6677083d2498f35.data":1,"cof-assets/cof-0123d327047dfb88f1e27733.data":1,"cof-assets/cof-019e04d09b905c73bc06e772.data":1,"cof-assets/cof-0260d44c4786857625328ec4.data":1,"cof-assets/cof-02f7bed476cda02d33c9f28e.data":2,"cof-assets/cof-031df7459c3d292549c4036f.data":2,"cof-assets/cof-0549009b49d75aa95a277f26.data":2,"cof-assets/cof-058ef195604f7b40cc92c7ee.data":2,"cof-assets/cof-05dea1743ad19e8f1a2a003f.data":2,"cof-assets/cof-068cf6e508ef0bf35bd26147.data":3,"cof-assets/cof-070c00a4fd4ed14521610160.data":3,"cof-assets/cof-083f9a58df99ffbc9e7e008b.data":3,"cof-assets/cof-086f794b59fa6f509df0952b.data":3,"cof-assets/cof-08a9580b29014cbfb034e763.data":3,"cof-assets/cof-08b615519669b8b58f15230d.data":4,"cof-assets/cof-08ec0103e37d96748ba617b6.data":4,"cof-assets/cof-0925534f62ff6fd3d18d3f5e.data":4,"cof-assets/cof-0a7424dc206ee3d1666e37fa.data":4,"cof-assets/cof-0aae13256d214b0ee183d922.data":4,"cof-assets/cof-0bc492aade399fb977c452ef.data":5,"cof-assets/cof-0cbef73ef1f4625de257b9af.data":5,"cof-assets/cof-0d23504342b9e1fe61e5debc.data":5,"cof-assets/cof-0d32a9b1b9887bb353f34fbb.data":5,"cof-assets/cof-0d8d6d0766fc450f463b4208.data":5,"cof-assets/cof-0d97970aa6814b7079937a11.data":6,"cof-assets/cof-0dc2d669de144f24a132bb69.data":6,"cof-assets/cof-0e6ffe369683a32d7b7e0207.data":6,"cof-assets/cof-0ec3354c29edbe51a3a3be8d.data":6,"cof-assets/cof-0efc95be7162b63726c64fee.data":6,"cof-assets/cof-0f0e6ed19d3c29b8eb7568c1.data":7,"cof-assets/cof-0f5b28ca81d098690bdf3923.data":7,"cof-assets/cof-0f624c1a71df0c3987e6e58e.data":7,"cof-assets/cof-1053ac66e50a44d223e39d22.data":7,"cof-assets/cof-1079a36fa3340ebcfa9b8ebb.data":7,"cof-assets/cof-113a511a250b482cdd83e926.data":8,"cof-assets/cof-1171f0ee4cb3205ea921c6cf.data":8,"cof-assets/cof-11c08ffe9fb22c166ca9c687.data":8,"cof-assets/cof-11f51eb7e1184a7e5f75fb6e.data":8,"cof-assets/cof-12a6d3cf5a0b9a1be3c437aa.data":8,"cof-assets/cof-1333380b4233761c7b4cc925.data":9,"cof-assets/cof-1461264814c576f1658e587d.data":9,"cof-assets/cof-148461cbdb2c323d84718ca6.data":9,"cof-assets/cof-1644da5d8208cbd6475e0b53.data":9,"cof-assets/cof-16655e0e58ccc61a30008663.data":9,"cof-assets/cof-1671324e649982e801f0512c.data":10,"cof-assets/cof-170643d27c1bf286b2fd97c5.data":10,"cof-assets/cof-1792acdbaf8e6b57db74b292.data":10,"cof-assets/cof-180d509a53008162dd0d38cc.data":10,"cof-assets/cof-185b797fa4e625186d7342d1.data":10,"cof-assets/cof-1881492029e9a61059a383a9.data":11,"cof-assets/cof-19605253807db3e56896687a.data":11,"cof-assets/cof-19b3483a2042c4bf915000eb.data":11,"cof-assets/cof-1a09722436ad53f53f949ffd.data":11,"cof-assets/cof-1a52ddfb7f7911cd8197468f.data":11,"cof-assets/cof-1ab91e12055df15ec34ce2b2.data":12,"cof-assets/cof-1aca2569d0e5625d63133910.data":12,"cof-assets/cof-1b477aa2e9cab655ded0c772.data":12,"cof-assets/cof-1b6c51abc6ac97bff2f9c476.data":12,"cof-assets/cof-1b7eb6a73ae6603f6868fe6b.data":12,"cof-assets/cof-1bbe587ec6f08da2e04fd6d1.data":13,"cof-assets/cof-1c0292fa93ea1fb016ac4976.data":13,"cof-assets/cof-1c7cf09163d07e9095957d92.data":13,"cof-assets/cof-1ca782c74288ff0b57eafd4f.data":13,"cof-assets/cof-1ce817394adf3d9517ce1868.data":13,"cof-assets/cof-1d1f04356f191fccac4e1260.data":14,"cof-assets/cof-1de60b3983a5b04f3bc2c34f.data":14,"cof-assets/cof-1dec5e84991558e8d033ea13.data":14,"cof-assets/cof-1e599de27ae431b9d9ca0bec.data":14,"cof-assets/cof-1f0bb47b8811263668caed5a.data":14,"cof-assets/cof-2070b2769bd68df4a39cd2ac.data":15,"cof-assets/cof-20eaeff5499ba80acb0b1d03.data":15,"cof-assets/cof-21819d93734f20c64bdc29c1.data":15,"cof-assets/cof-21a26e3590411551aa007453.data":15,"cof-assets/cof-221608fa45b8e8a6fc483ebd.data":15,"cof-assets/cof-22743f9e30257e4236bdcc6c.data":16,"cof-assets/cof-228fc780c43eb583a496f7cc.data":16,"cof-assets/cof-232a1fd4b45e2ce5f9fb9c1b.data":16,"cof-assets/cof-235cfab8930ba7f6a04a2380.data":16,"cof-assets/cof-2459ecf6d62cf371ce731530.data":16,"cof-assets/cof-24a2bfc40b55abc2e025aa71.data":17,"cof-assets/cof-25f34ebad30d017411439731.data":17,"cof-assets/cof-2655f0215511e25911a7ada3.data":17,"cof-assets/cof-26f7d63f2375c8b2edc077ce.data":17,"cof-assets/cof-26fee0ebb8328479f0377ef4.data":17,"cof-assets/cof-275856675b06ba1a6fe68a33.data":18,"cof-assets/cof-2766f789dba4cf8f6e239441.data":18,"cof-assets/cof-27e63069427bf8900c658ac6.data":18,"cof-assets/cof-28459b95ce454cbfb1762365.data":18,"cof-assets/cof-28553288ee83bf2603dce3d2.data":18,"cof-assets/cof-292ee2fcb1acf24f11a9794f.data":19,"cof-assets/cof-29c30ea3ba56bd441d4e8cec.data":19,"cof-assets/cof-2b507e8a303bcf5d3c2e82a4.data":19,"cof-assets/cof-2b7493d150592e26da80424d.data":19,"cof-assets/cof-2c6357c02abcf694f7d1070f.data":19,"cof-assets/cof-2c82ec2f06812d4cff2d5dc5.data":20,"cof-assets/cof-2cc3fc157cadce886582683b.data":20,"cof-assets/cof-2d450b03219f1b85799a0c2b.data":20,"cof-assets/cof-2d5c81f12799bacacf24a655.data":20,"cof-assets/cof-2d74f934aac31909ae48f65f.data":20,"cof-assets/cof-2dca8dba10164fee2cac4532.data":21,"cof-assets/cof-2dea486928ab6d74f9545222.data":21,"cof-assets/cof-2e29d7c1e2cfe93dc15a3689.data":21,"cof-assets/cof-2e5cb50171e80acb91d6a86f.data":21,"cof-assets/cof-2f7da1f176b3cf22b3ab1a92.data":21,"cof-assets/cof-30d420261729c5f153db302e.data":22,"cof-assets/cof-31bbad9feb4e601c9529e343.data":22,"cof-assets/cof-31f5a78f88da870db70a49d0.data":22,"cof-assets/cof-31f6865d48ce7ba7f4ed0134.data":22,"cof-assets/cof-328f0b720bf50cb7abb2c499.data":22,"cof-assets/cof-32e0268784c944aa04b857d7.data":23,"cof-assets/cof-32e2bbc600be330b2f2963df.data":23,"cof-assets/cof-3342e1f993a0bf3ebafb321e.data":23,"cof-assets/cof-33434779cb24cb330def61f3.data":23,"cof-assets/cof-34242998ca17ee9c12d2916d.data":23,"cof-assets/cof-34e09012a6d7ef8addb2276e.data":24,"cof-assets/cof-3503df01ca46b2aa491a0e0c.data":24,"cof-assets/cof-35a756eeeeafc68ac92ad2fc.data":24,"cof-assets/cof-36732641f80e4cc83702c9fc.data":24,"cof-assets/cof-3685a8a6f432bbcf490be94e.data":24,"cof-assets/cof-3791913c70c1e2719d1b83b2.data":25,"cof-assets/cof-383d5676252a444a5b5f082a.data":25,"cof-assets/cof-38957ae1ebafc0c69e6f249e.data":25,"cof-assets/cof-38e1a8479ba6bdead23abcfb.data":25,"cof-assets/cof-396609b64163a9494edc6f4b.data":25,"cof-assets/cof-396ed2f0ed29233fdc9f8a0f.data":26,"cof-assets/cof-3ac2eb4441e9a59eb6b3d1f2.data":26,"cof-assets/cof-3c0daa392135e66e846d84f6.data":26,"cof-assets/cof-3c7d189efb8ea5fce2895a35.data":26,"cof-assets/cof-3c9e7f9d8d668aa104652c29.data":26,"cof-assets/cof-3d515dd8813b969bd5b00cb5.data":27,"cof-assets/cof-3e314fdc8e94e473c8e12981.data":27,"cof-assets/cof-3e96acc74ccc0b16e8f7e5a4.data":27,"cof-assets/cof-3fb4f9cf7651cd7c2790c6a4.data":27,"cof-assets/cof-3fc32e9a369d5c8568ddf2ba.data":27,"cof-assets/cof-401881c7109f5f1e1b9246c4.data":28,"cof-assets/cof-4059f4e3dc00c62f2e7aa40a.data":28,"cof-assets/cof-40620e82cda0a41f9a04c3c3.data":28,"cof-assets/cof-4069e091972f6b848230090b.data":28,"cof-assets/cof-4094b38b92d04b79245f93b8.data":28,"cof-assets/cof-40c9393c71526947fc103980.data":29,"cof-assets/cof-42a0297664993338259e627d.data":29,"cof-assets/cof-440da5e6b2267dc80ab625a7.data":29,"cof-assets/cof-44676c17d405542c153b1aa7.data":29,"cof-assets/cof-44b18d385f8809904cc986b3.data":29,"cof-assets/cof-45615580d54b22cd6b7d6d45.data":30,"cof-assets/cof-467235e87d8bf87c71a0515f.data":30,"cof-assets/cof-469a93580530bd2e74ac82a8.data":30,"cof-assets/cof-46a8d250a52146943ecc36e9.data":30,"cof-assets/cof-4962587defeed86cdbed9a41.data":30,"cof-assets/cof-4981bceac2ee41c249539b81.data":31,"cof-assets/cof-4a98d9a26c2c9d91643cf904.data":31,"cof-assets/cof-4a9c6195b209d8d67e0012ff.data":31,"cof-assets/cof-4b721c270c19238de6517bed.data":31,"cof-assets/cof-4b7b86710ae6456abc272537.data":31,"cof-assets/cof-4bcf79a56df1cfbe8c22b466.data":32,"cof-assets/cof-4bde3a1b1b0fa466b81beb82.data":32,"cof-assets/cof-4c2938abc6d9da46df1cd381.data":32,"cof-assets/cof-4c49511b39e8bb37098cc286.data":32,"cof-assets/cof-4cba707abe1aad35f387d3f5.data":32,"cof-assets/cof-4cda00f584df755af87ab6cf.data":33,"cof-assets/cof-4d1fdd346d8bb1fecb6050af.data":33,"cof-assets/cof-4e236595c644f3db5c2c7160.data":33,"cof-assets/cof-4e499fdb3fe604f0f9964d9e.data":33,"cof-assets/cof-5020acbbb02901e153a71714.data":33,"cof-assets/cof-503142339886d20cf2ceb267.data":34,"cof-assets/cof-50414fc2cfdb57caa8333776.data":34,"cof-assets/cof-507f92385424345dee8f9f9a.data":34,"cof-assets/cof-50d0fe890640ae41b258d759.data":34,"cof-assets/cof-50ec7f212f1de589d72e079d.data":34,"cof-assets/cof-5134e59b7a351e3c781a5828.data":35,"cof-assets/cof-51a0f972b48a0a2e7c291ff3.data":35,"cof-assets/cof-520e569ef8a713a8fd821e20.data":35,"cof-assets/cof-52368117949d1535b60a4667.data":35,"cof-assets/cof-526dcd0539c1c03f01b16c03.data":35,"cof-assets/cof-534e2d633491fec4a61601ca.data":36,"cof-assets/cof-546b4ef54190ebed0f534ffb.data":36,"cof-assets/cof-548f2bfd4a57d844f6b11910.data":36,"cof-assets/cof-54f44f973a033a2c2cf3d2aa.data":36,"cof-assets/cof-55a99516e62767c85feaf682.data":36,"cof-assets/cof-5661e8e155a13f57d5511326.data":37,"cof-assets/cof-569c094a4a27cf289969b240.data":37,"cof-assets/cof-575e50d0da509175430ee805.data":37,"cof-assets/cof-57973935d7e95ff6a69cf3b1.data":37,"cof-assets/cof-57a256ead65ecc7b4ce49b87.data":37,"cof-assets/cof-5834cfda9c7a914fb737fa25.data":38,"cof-assets/cof-58a5fd4dc6f9d3651698841e.data":38,"cof-assets/cof-58b64406823cbf9d88e0219e.data":38,"cof-assets/cof-58e6edd0fe808da916738505.data":38,"cof-assets/cof-59e8203df56c00ad46ac95cf.data":38,"cof-assets/cof-5a2ff374f57c23ca55f1c780.data":39,"cof-assets/cof-5c1557eaca90726a14310b67.data":39,"cof-assets/cof-5d98aa0c209310c0fe088853.data":39,"cof-assets/cof-5ed1be26bb7db158ff21e17e.data":39,"cof-assets/cof-5fde969736692736189a190c.data":39,"cof-assets/cof-602261c58cdcc32e27b0ea68.data":40,"cof-assets/cof-6056a4fd83f7952823a44899.data":40,"cof-assets/cof-606cdc574dd926b012f66360.data":40,"cof-assets/cof-609f1170ec006511383aa31d.data":40,"cof-assets/cof-613f586c6704ad8e348ce015.data":40,"cof-assets/cof-6140205616740ce85629328c.data":41,"cof-assets/cof-61f1993bd8c427863a76ea52.data":41,"cof-assets/cof-623706cb859610aa58bd00e4.data":41,"cof-assets/cof-623a0bd11c0e9db4f57d5d7d.data":41,"cof-assets/cof-62de8373eb1704a9f3cf1b06.data":41,"cof-assets/cof-62e2bc53de43c1da6704858a.data":42,"cof-assets/cof-62f3a27b9af4d07dd767bc37.data":42,"cof-assets/cof-6316aba344b31b70b7d54653.data":42,"cof-assets/cof-6424bb2de4cc8edea7848a3e.data":42,"cof-assets/cof-646b3b6d1c0600579df52515.data":42,"cof-assets/cof-64af431957979ca195ce8f84.data":43,"cof-assets/cof-65469f434ef86ac352e290dc.data":43,"cof-assets/cof-658b431b72b9f16499566cde.data":43,"cof-assets/cof-66102b36faa4273e9b96b769.data":43,"cof-assets/cof-663e8da689761c27ee00dd2a.data":43,"cof-assets/cof-66a2cf218473587b388de25e.data":44,"cof-assets/cof-677065be14eec6dc47ffb1e8.data":44,"cof-assets/cof-67bdd482a50d5d494e457cb3.data":44,"cof-assets/cof-67c47a34d9c3b728a519f2cf.data":44,"cof-assets/cof-680df649c7da31659ccc0932.data":44,"cof-assets/cof-6826671beb186475c7b40def.data":45,"cof-assets/cof-682e9e63e99fe4d8bc4f8a2a.data":45,"cof-assets/cof-6873c8c1a4091b85e459f4eb.data":45,"cof-assets/cof-695382039fee64a05ab840e1.data":45,"cof-assets/cof-69548aad956d7a66698d7903.data":45,"cof-assets/cof-6974ba8016ab8747f369fc7f.data":46,"cof-assets/cof-6a26704f55ae30ba207fc4a5.data":46,"cof-assets/cof-6a7a6ce250e70038967caf34.data":46,"cof-assets/cof-6abd2d18b2755e9127fc5758.data":46,"cof-assets/cof-6abf691030d56cb5047e1b38.data":46,"cof-assets/cof-6b03ea8cce76bec47f0abd4f.data":47,"cof-assets/cof-6b34b49958c63e676a360be7.data":47,"cof-assets/cof-6be742c724559cb614fe369c.data":47,"cof-assets/cof-6c7c712c21cdec9793af9344.data":47,"cof-assets/cof-6cc8ac059ee5fb62d346d097.data":47,"cof-assets/cof-6d05c6cc5c2b0420ea6c5b90.data":48,"cof-assets/cof-6d0d2ac7318455c442a2f12e.data":48,"cof-assets/cof-6d1456ac9475203ceb492479.data":48,"cof-assets/cof-6d54c08f6f9f2a7ea6e516a4.data":48,"cof-assets/cof-6d75fd855c33d3e6cca3fa0c.data":48,"cof-assets/cof-6da0d260c04c6234ad157fda.data":49,"cof-assets/cof-6dc1afda571268b7f2e3e2f4.data":49,"cof-assets/cof-6dfe02a558a1194debf5bc01.data":49,"cof-assets/cof-6ec8cba656aa78ffff15bd3a.data":49,"cof-assets/cof-6ecddbbef4aa8f21db43f51b.data":49,"cof-assets/cof-6f1b12c484399b7d815df665.data":50,"cof-assets/cof-6f2314d6fb93f8f26dddc4f4.data":50,"cof-assets/cof-6f8dc111fdcf6f06e4dd5039.data":50,"cof-assets/cof-6f9c0b5f3974c5b56a3762d6.data":50,"cof-assets/cof-70448eb8e422ffd887aca454.data":50,"cof-assets/cof-7099cd8ea19f73936a43b883.data":51,"cof-assets/cof-713584217951e0850d3aab42.data":51,"cof-assets/cof-71439bec5cbf8583a86ec663.data":51,"cof-assets/cof-71a1bff609a7bd3390037c0c.data":51,"cof-assets/cof-71b462a4984547a521694dcd.data":51,"cof-assets/cof-71c43598851c94c1b3f8dd23.data":52,"cof-assets/cof-7223fa216566ed9571923706.data":52,"cof-assets/cof-72565d9edad144501aad17bb.data":52,"cof-assets/cof-72caa63109787732892cd115.data":52,"cof-assets/cof-7404be1d3e2cbf03ab9c4a89.data":52,"cof-assets/cof-742f3be0a87b45ae5cf0faf5.data":53,"cof-assets/cof-7439d80a437b09c1dd5781c2.data":53,"cof-assets/cof-74906292c90a6996f5bbaf58.data":53,"cof-assets/cof-7523a1267fcb0b65b1b3618e.data":53,"cof-assets/cof-759f1685177898f54ce87b98.data":53,"cof-assets/cof-767c9ad7e26d0163cf521673.data":54,"cof-assets/cof-770119690a183cbeb6b2ec68.data":54,"cof-assets/cof-780f99da446f5db84bca1abf.data":54,"cof-assets/cof-78babe06991a77e1dd269a31.data":54,"cof-assets/cof-793608b1f6e452198e49ab38.data":54,"cof-assets/cof-793db844e1aa45645d635d14.data":55,"cof-assets/cof-7999c320c3e846961b3d7e0d.data":55,"cof-assets/cof-7a43654a0673297b0fb879f8.data":55,"cof-assets/cof-7a5cc64d2ab360523b75c31f.data":55,"cof-assets/cof-7a649fe3e2fcf4341d597e68.data":55,"cof-assets/cof-7a770fdfa3448c5c65176a4f.data":56,"cof-assets/cof-7a8e89d67618623f6463545d.data":56,"cof-assets/cof-7ab1120cf958d607da6ab4e7.data":56,"cof-assets/cof-7ae0f86d07c90dc81e58323a.data":56,"cof-assets/cof-7b5937f6d1497a414981e02b.data":56,"cof-assets/cof-7bda92b3ff152abcc82e4d94.data":57,"cof-assets/cof-7c551d451b83331b0ad5f096.data":57,"cof-assets/cof-7cb4d5a874598acaea155e20.data":57,"cof-assets/cof-7cdc42acb19e81ebf3007223.data":57,"cof-assets/cof-7dcb2ac159377a445f935764.data":57,"cof-assets/cof-7e9612d25498e7bf24e967c8.data":58,"cof-assets/cof-7f8a537906a3b30e1fd0ef54.data":58,"cof-assets/cof-7fdd3c65d78a6b18a0f60a54.data":58,"cof-assets/cof-8070eae5844cf8c5c1184e2d.data":58,"cof-assets/cof-8121c74283843bc5309085d8.data":58,"cof-assets/cof-81ac30577b398b2c03361ebf.data":59,"cof-assets/cof-8203e279d85fc58e463f5e4d.data":59,"cof-assets/cof-82740407a9d93df2b39a1f3c.data":59,"cof-assets/cof-83c7628124755f80426e8bf1.data":59,"cof-assets/cof-843f4391fd067460ff77759b.data":59,"cof-assets/cof-85c3405fa607103cf9ba6423.data":60,"cof-assets/cof-8769a503df54bdeb9416d3de.data":60,"cof-assets/cof-87971ffe5961293a2a7b6b8e.data":60,"cof-assets/cof-87bf8335e3e49306f3c77ded.data":60,"cof-assets/cof-87c8b9fa1161e4dc2327125e.data":60,"cof-assets/cof-87d3c7f9bbec971eb78e39fb.data":61,"cof-assets/cof-87d5df8bd538ed77bfd83c4c.data":61,"cof-assets/cof-87e2adadc222f52d26da7025.data":61,"cof-assets/cof-8827363c0536456fdd619e33.data":61,"cof-assets/cof-88f29ef8887221c644c701ec.data":61,"cof-assets/cof-88fcb7a988aad89e95b61e33.data":62,"cof-assets/cof-893efc8ba3ae06f2bd5fe846.data":62,"cof-assets/cof-8a57064fc11fb8ae01191ef2.data":62,"cof-assets/cof-8a7d18d6bec919372a6fd532.data":62,"cof-assets/cof-8b7fe45cf7ce6631b4155d7c.data":62,"cof-assets/cof-8b9f633b6da6e992ee7effed.data":63,"cof-assets/cof-8c73daea87c4ed8136c23bc2.data":63,"cof-assets/cof-8c98938d4eeccf89af0be33d.data":63,"cof-assets/cof-8d196c45c52de35b38772fb4.data":63,"cof-assets/cof-8db51a2110a3c3e5a1dee6dd.data":63,"cof-assets/cof-8dfd22064ef755a3b02961b9.data":64,"cof-assets/cof-8e0633ac9c8c9d74f9da445c.data":64,"cof-assets/cof-8ed93aa0906925649caad2e5.data":64,"cof-assets/cof-8f421d718a4b3e34de04db46.data":64,"cof-assets/cof-8fa339e24c53f8c35cffc73b.data":64,"cof-assets/cof-905b4686833b06e420460523.data":65,"cof-assets/cof-90fe8b03f17786d021b5ae55.data":65,"cof-assets/cof-911061992e86204f2f77a113.data":65,"cof-assets/cof-91a07318ebd8bc6228f50154.data":65,"cof-assets/cof-931a46b61dd459ae7c466814.data":65,"cof-assets/cof-93968492a9e7c1a20d02ebb7.data":66,"cof-assets/cof-93edf9e1214f141315ebb4de.data":66,"cof-assets/cof-945854112b61d4ab7803d843.data":66,"cof-assets/cof-9498b73218fabbb333d0a217.data":66,"cof-assets/cof-94bd32e1300e8df0d002850f.data":66,"cof-assets/cof-96319fcce8e1e13fa91f120f.data":67,"cof-assets/cof-97130f797293bf18b13912c1.data":67,"cof-assets/cof-971d630465629be6bcb3ba71.data":67,"cof-assets/cof-9761a1f09c617d1f8a087616.data":67,"cof-assets/cof-97789703eaae486c3f2356dc.data":67,"cof-assets/cof-97aea53e170e4d16b96639e8.data":68,"cof-assets/cof-97dceb9ba93013f923530fe5.data":68,"cof-assets/cof-984ac6f4fc3c67e09badee65.data":68,"cof-assets/cof-9891579e073b68c7e4a92625.data":68,"cof-assets/cof-9af4d5b9ec0017005cba23c6.data":68,"cof-assets/cof-9b831970a540891665cb0ee3.data":69,"cof-assets/cof-9c135480218ffe6cf1114c92.data":69,"cof-assets/cof-9c2393b40cbc44f5092008a7.data":69,"cof-assets/cof-9c8b551cafe35535e136f5a4.data":69,"cof-assets/cof-9c9c346ab15296f150a36e66.data":69,"cof-assets/cof-9ce5577df42f709c309a2654.data":70,"cof-assets/cof-9d259f9754f9bfd459dffd50.data":70,"cof-assets/cof-9daac7295e1281f09265343a.data":70,"cof-assets/cof-9e8c2fab313f3f817e9b3a3c.data":70,"cof-assets/cof-9e9070d90225c23d4dbe1b41.data":70,"cof-assets/cof-a037927a204646f31ac53287.data":71,"cof-assets/cof-a098bd6dc2b15e996552ac01.data":71,"cof-assets/cof-a0dc200a4612e3c939802670.data":71,"cof-assets/cof-a11097822266bbf7e549cee2.data":71,"cof-assets/cof-a17fc8ca14a35bbc676cbf75.data":71,"cof-assets/cof-a1871fe04e6c788ffb4ad60f.data":72,"cof-assets/cof-a1dd0b17d21e4765d1a8ab50.data":72,"cof-assets/cof-a1e88845575f7332285967a4.data":72,"cof-assets/cof-a289007431e3e51b6742b5e6.data":72,"cof-assets/cof-a2be1053b1b6170229c2cd3a.data":72,"cof-assets/cof-a2ce8744743de4569f6b9bc1.data":73,"cof-assets/cof-a30a3371b26496850beeb06e.data":73,"cof-assets/cof-a4ba9f0fe94b6cdca8395d7c.data":73,"cof-assets/cof-a4fdda214e49d56ea5f42063.data":73,"cof-assets/cof-a501c0a89cbab914c8c26c41.data":73,"cof-assets/cof-a52b17288598ddc62917cf4d.data":74,"cof-assets/cof-a5516fc36f569c7ef6787197.data":74,"cof-assets/cof-a6214f941a348837a4f93482.data":74,"cof-assets/cof-a767122d06edb49e2cdef489.data":74,"cof-assets/cof-a7fb4ef416ccdfe98f866560.data":74,"cof-assets/cof-a96be30b30bc8f8367a33ef6.data":75,"cof-assets/cof-a9bfce3e102a0cdc7dd09baf.data":75,"cof-assets/cof-aa329b46f5032e5295806097.data":75,"cof-assets/cof-aad89117c3a36d15b1c5fa34.data":75,"cof-assets/cof-ab6a4aa6e7c5cffd02e49be1.data":75,"cof-assets/cof-abdcc472c20f4ab6342d48ea.data":76,"cof-assets/cof-abfd46d5d462ef50a5d36706.data":76,"cof-assets/cof-ac53a025148bab562237e80a.data":76,"cof-assets/cof-ac730438252f6f9ccc6d4885.data":76,"cof-assets/cof-ac89cd859dd9d2f04df8a9bf.data":76,"cof-assets/cof-ad1877ab75484d5b2f04b835.data":77,"cof-assets/cof-ad79f3d88385eac2f4eadee7.data":77,"cof-assets/cof-ad9c6115812cdf6996841cb4.data":77,"cof-assets/cof-adf3ca1fe446ac8cd4d54251.data":77,"cof-assets/cof-ae5c7c0354d66f8fb8dc12f5.data":77,"cof-assets/cof-ae685fd96a09709ef65ae118.data":78,"cof-assets/cof-aec55f6ec84efc397689f869.data":78,"cof-assets/cof-b040c947f7450205b2072ac8.data":78,"cof-assets/cof-b19362f877bc1c1447d4a79b.data":78,"cof-assets/cof-b1b8c72c8364e7e98d6e426c.data":78,"cof-assets/cof-b211c23addf56368e0ab2e96.data":79,"cof-assets/cof-b2bf9cc10b4f165f7146d747.data":79,"cof-assets/cof-b35c2f39361869a956f59d9e.data":79,"cof-assets/cof-b375b2e73c45688b4ca10959.data":79,"cof-assets/cof-b3a16a646471b4a0a4830d2d.data":79,"cof-assets/cof-b3bb57c11ce6990cb2e89fae.data":80,"cof-assets/cof-b3ea518bee08aea0e9cf2ecf.data":80,"cof-assets/cof-b461ea83698fc65648695784.data":80,"cof-assets/cof-b4c1e1efbd89299b8cac1abc.data":80,"cof-assets/cof-b58a5e2cc4997cba175222bf.data":80,"cof-assets/cof-b6a7d85295654953d9fca6ca.data":81,"cof-assets/cof-b7819c71f53f6da1281412b6.data":81,"cof-assets/cof-b819bb61ad63353dc3765102.data":81,"cof-assets/cof-b871287b9990f30623b9a64f.data":81,"cof-assets/cof-b8ce115b4ab3ae5a55c18c1d.data":81,"cof-assets/cof-b9379c58c0e7de4ca047d821.data":82,"cof-assets/cof-b9a15650efd4591cddb32707.data":82,"cof-assets/cof-ba08b266ab163d806f9af039.data":82,"cof-assets/cof-bad1f993cffcc1da4b6e4f5a.data":82,"cof-assets/cof-bb2b69f7bcfba9150adb3a7f.data":82,"cof-assets/cof-bbc5d6797cd03a75a3c01f18.data":83,"cof-assets/cof-bc079a537a14f1e135034a95.data":83,"cof-assets/cof-bc7b0e37276b9bded37ac9a9.data":83,"cof-assets/cof-bcd7bb14e8a12acb07096474.data":83,"cof-assets/cof-bd6f18ce07a3dca054ebfa7b.data":83,"cof-assets/cof-bdf60a4e703f3190123575f0.data":84,"cof-assets/cof-be0c7aa282379db3166be7bf.data":84,"cof-assets/cof-be4302c1467695a785b78ff3.data":84,"cof-assets/cof-bf4c504eab4f50f1190ee2db.data":84,"cof-assets/cof-bfaef6b6afa32f27e2b66a3c.data":84,"cof-assets/cof-c0e8ed5183171a8e8139487a.data":85,"cof-assets/cof-c18825b705cacf42cdcefde9.data":85,"cof-assets/cof-c1893776a3455a50e5314252.data":85,"cof-assets/cof-c1d6093da9ef773c636df5d8.data":85,"cof-assets/cof-c267f53950adad02f798605b.data":85,"cof-assets/cof-c2b8c3f3f871ab3893f6efe7.data":86,"cof-assets/cof-c44fc13d87d518147611ac32.data":86,"cof-assets/cof-c4546792abee8db5fe043b66.data":86,"cof-assets/cof-c472cb79380d5da089fcf9c0.data":86,"cof-assets/cof-c4af0af463616babf4c57141.data":86,"cof-assets/cof-c50538faa1eac8d9080ff49f.data":87,"cof-assets/cof-c5591e130ffbe8420bd12987.data":87,"cof-assets/cof-c5f0b95cc86b5bdbaf4766db.data":87,"cof-assets/cof-c60588ac71f6900873491219.data":87,"cof-assets/cof-c60905da8f10499202a49c75.data":87,"cof-assets/cof-c651af8c65f9b73f64a12586.data":88,"cof-assets/cof-c69172d1be23e67dce93d288.data":88,"cof-assets/cof-c6e1e2450c9d7318fbe92a4f.data":88,"cof-assets/cof-c751d7ed8ee68e13f3cba15c.data":88,"cof-assets/cof-c75bae88e37120b9a742f93f.data":88,"cof-assets/cof-c7a416956a64b4db039ab6cd.data":89,"cof-assets/cof-c878bedfa183f409157b3c79.data":89,"cof-assets/cof-c8cb68fbe057f941d1f8a30c.data":89,"cof-assets/cof-c9145b080564d099200505c7.data":89,"cof-assets/cof-ca13f03a6f61267c428ceeda.data":89,"cof-assets/cof-ca6bdc50ccd9403951e99d5d.data":90,"cof-assets/cof-ca86be43b0fc640dea93afa8.data":90,"cof-assets/cof-ca9c6a28a96fd7cd18917ff7.data":90,"cof-assets/cof-cb46d5f6a548a4da8dd60d99.data":90,"cof-assets/cof-cb658938317d1dfa6409ca03.data":90,"cof-assets/cof-cc84efedbeba8c1ce9a19d54.data":91,"cof-assets/cof-cd2ad278ffb8cc86691d72a4.data":91,"cof-assets/cof-ce8382d746d5e3e320e09051.data":91,"cof-assets/cof-cf01604678912fc8e57e8dbf.data":91,"cof-assets/cof-cf988e1d216226a75e3b237e.data":91,"cof-assets/cof-cffdfe0de79f829acc3eb249.data":92,"cof-assets/cof-d07525193adeae577cf750d3.data":92,"cof-assets/cof-d1890ce47aa4231a029c8131.data":92,"cof-assets/cof-d222c534404bc8045cb47f7a.data":92,"cof-assets/cof-d266af607e752f9ee2f96906.data":92,"cof-assets/cof-d4ae21b71ce3930126392c19.data":93,"cof-assets/cof-d4d9f2ed3e4b23b67aff2a64.data":93,"cof-assets/cof-d597d9e6254dc203ed42c4e8.data":93,"cof-assets/cof-d7c6e6dd183cd56bffe34b21.data":93,"cof-assets/cof-d80d3da3c95f4a190c7f4854.data":93,"cof-assets/cof-d818f158bb3caad4958037a1.data":94,"cof-assets/cof-d878724e0312c1bbaf60e058.data":94,"cof-assets/cof-d8ea11c904fcdaee6644104a.data":94,"cof-assets/cof-da0c60b0ac97c6d188264a74.data":94,"cof-assets/cof-da2521c6a081ac296b1e239e.data":94,"cof-assets/cof-da728d92cd6de3e45ae8458f.data":95,"cof-assets/cof-da9d6825051a3fd3df070cd7.data":95,"cof-assets/cof-db89488dfaef13f994d7dab4.data":95,"cof-assets/cof-dbc5550b9f01838e89824f2d.data":95,"cof-assets/cof-dc0e28cb45f8355daa835550.data":95,"cof-assets/cof-dd4ee5e55ee90e86bd9542af.data":96,"cof-assets/cof-de217a518c3517ac1d26bc4c.data":96,"cof-assets/cof-df048b29a6a07bab196f7a8d.data":96,"cof-assets/cof-df170e4cbeb96b100ae862e1.data":96,"cof-assets/cof-dfff92533057b93358005142.data":96,"cof-assets/cof-e045f97b6a963a42f6cf5b43.data":97,"cof-assets/cof-e0bcaf8276aae5d0d342ac97.data":97,"cof-assets/cof-e118bb7ca2bde89daa7cb349.data":97,"cof-assets/cof-e21429d361a9937225d9c331.data":97,"cof-assets/cof-e243edb860ae5b490115259b.data":97,"cof-assets/cof-e440febd50396b5a9b2aa685.data":98,"cof-assets/cof-e444ac25b0e42e7307a40c6f.data":98,"cof-assets/cof-e44ca9cccccb79675433793a.data":98,"cof-assets/cof-e47e34170d6f2ed36d7dace9.data":98,"cof-assets/cof-e52d7a6c2953245fcf46dbec.data":98,"cof-assets/cof-e57d4ecf1d56f9fc921cd302.data":99,"cof-assets/cof-e5eeee8f77e38da8a5c8988f.data":99,"cof-assets/cof-e5ef5423bff803f608a8e965.data":99,"cof-assets/cof-e67b10801925e945939ef816.data":99,"cof-assets/cof-e6922de233af157e31dcd962.data":99,"cof-assets/cof-e698b0c80989ea84605f02ad.data":100,"cof-assets/cof-e6b7e79ff8a034d97d2f4f1a.data":100,"cof-assets/cof-e7da12139cc741aa6e61d938.data":100,"cof-assets/cof-e88b3a2f90edbdb6886d8164.data":100,"cof-assets/cof-e8ba905b93940b0fd48246e7.data":100,"cof-assets/cof-e90418d2097b2dc68d357f90.data":101,"cof-assets/cof-e9830d5059540e00454d7457.data":101,"cof-assets/cof-ea57a5076782fcfb3690c782.data":101,"cof-assets/cof-ea7e964e4bc124cd554ccbee.data":101,"cof-assets/cof-eab04971276b4f60f1b598ef.data":101,"cof-assets/cof-eb46aabde4243a80459a9e01.data":102,"cof-assets/cof-eb89b3f7a9033da6c7ce7d00.data":102,"cof-assets/cof-ec14671d81ff93c16c8a06b6.data":102,"cof-assets/cof-ec272488cccaf001f3267983.data":102,"cof-assets/cof-ec810b5658eb33b46e119a79.data":102,"cof-assets/cof-ece40e9a4edb802192d7c51d.data":103,"cof-assets/cof-ed07288dea7971ffe7aa352d.data":103,"cof-assets/cof-ed136e4bb2dc69a2942a41cc.data":103,"cof-assets/cof-ee341a1e0bcd1297e47abc4f.data":103,"cof-assets/cof-ee6d677ecc8b71dac3900d6a.data":103,"cof-assets/cof-ee97e2ce603978831ddc383c.data":104,"cof-assets/cof-eeade570bbe9e42839ddde56.data":104,"cof-assets/cof-efb0e01345b2086fe2c2a528.data":104,"cof-assets/cof-f12feeff67b6451734443720.data":104,"cof-assets/cof-f1b5f35abb344d79e4b8fe5b.data":104,"cof-assets/cof-f395d88f921b7b0f54782baa.data":105,"cof-assets/cof-f3e74227a455dfa25606dde8.data":105,"cof-assets/cof-f3edbdfe7fe2145455b0afea.data":105,"cof-assets/cof-f40f3f6743107d1f69a6b922.data":105,"cof-assets/cof-f4a35790ba8c53414a54f292.data":105,"cof-assets/cof-f51acbaa6e2f05297d859bf9.data":106,"cof-assets/cof-f6a783dbee1bb2573f9f4bd8.data":106,"cof-assets/cof-f6ee22709bce0041b20cdf6e.data":106,"cof-assets/cof-f70f42ddb37730938b638151.data":106,"cof-assets/cof-f732cd972a178e5510fc3f37.data":106,"cof-assets/cof-f761f818e369cd327e972da9.data":107,"cof-assets/cof-f7d4de7315727141b2e63293.data":107,"cof-assets/cof-f8be7cd0f497854096af5c3f.data":107,"cof-assets/cof-f95fed6af2ab52d9e317efd6.data":107,"cof-assets/cof-f9b907dc0f8471032341ca99.data":107,"cof-assets/cof-f9cf32a4beeabadbe1a6c572.data":108,"cof-assets/cof-fa63ee3f2c4eb4023a336ddb.data":108,"cof-assets/cof-fac2d54dc4a943d90dfcf678.data":108,"cof-assets/cof-fade02363ee7cf4e878485c9.data":108,"cof-assets/cof-faed15564f39d927ef9f3e4d.data":108,"cof-assets/cof-fbacf90d2bed3f68831b9f6e.data":109,"cof-assets/cof-fbb9573dcbbb43271a511560.data":109,"cof-assets/cof-fbbad76e9633ac2721a218d9.data":109,"cof-assets/cof-fbd8151af84b25e3832f485c.data":109,"cof-assets/cof-fc7c35a24b40f020ac5b0d3d.data":109,"cof-assets/cof-fe9fb5e81726237acc2da280.data":110,"cof-assets/cof-fed3d5383c412eab88a5c236.data":110,"cof-assets/cof-fedcf7062f28bb00a9d92e05.data":110,"cof-assets/cof-ff039d9562bee9b5c13a0043.data":110,"cof.data":0,"cof.js":0,"cof.wasm":[[111,"cof.wasm~00",18301448],[111,"cof.wasm~01",18301448],[112,"cof.wasm~02",18301448],[112,"cof.wasm~03",18301448],[113,"cof.wasm~04",18301448],[113,"cof.wasm~05",18301443]],"image.bin":[[114,"image.bin~00",16801792],[114,"image.bin~01",16801792],[115,"image.bin~02",16801792],[115,"image.bin~03",16801792],[116,"image.bin~04",16801792]],"index.html":0,"programs.txt":0},"gunzip":[]};

  var script = document.currentScript;
  var where = /^(.*?@)([^\/?#]+)\//.exec(script && script.src || '');
  if (!where) {
    console.error('[jsd] cannot tell which commit this page was loaded from');
    return;
  }
  var PREFIX = where[1];
  var HOME = where[2];
  // The page's own address (set by the host site). Code that resolves paths
  // against location.href or document.URL instead of <base> lands here.
  var ROOT = typeof window.__jsdRoot === 'string' ? window.__jsdRoot : null;
  // The page's folder inside the game, when the host could not put it in the
  // page's address (a site opened from a file cannot change it).
  var SUB = typeof window.__jsdSub === 'string' ? window.__jsdSub : '';
  var refs = M.refs.map(function (r) { return r || HOME; });
  var files = M.files;
  var gunzip = {};
  (M.gunzip || []).forEach(function (p) { gunzip[p] = true; });
  var own = Object.prototype.hasOwnProperty;
  var noop = function () {};

  function encodePath(p) {
    return p.split('/').map(encodeURIComponent).join('/');
  }

  function cdnUrl(shard, path) {
    return PREFIX + refs[shard] + '/' + encodePath(path);
  }

  function absolute(u) {
    try { return new URL(String(u), document.baseURI).href; } catch (e) { return null; }
  }

  // Path inside the game for a URL that points into this repo, else null.
  function gamePath(u) {
    var a = absolute(u);
    var p;
    if (!a) return null;
    if (a.indexOf(PREFIX) === 0) {
      var rest = a.slice(PREFIX.length);
      var slash = rest.indexOf('/');
      if (slash < 0) return null;
      p = rest.slice(slash + 1);
    } else if (ROOT && a.indexOf(ROOT) === 0) {
      p = SUB + a.slice(ROOT.length);
    } else {
      return null;
    }
    p = p.replace(/[?#].*$/, '');
    try { p = decodeURIComponent(p); } catch (e) {}
    if (p === '' || p.charAt(p.length - 1) === '/') p += 'index.html';
    return p;
  }

  function lookup(p) {
    return p !== null && own.call(files, p) ? files[p] : undefined;
  }

  // A single file in one shard that the browser can fetch as it is.
  function directUrl(p, e) {
    return typeof e === 'number' && !gunzip[p] ? cdnUrl(e, p) : null;
  }

  var TYPES = {
    wasm: 'application/wasm', js: 'text/javascript', mjs: 'text/javascript',
    json: 'application/json', html: 'text/html', css: 'text/css', txt: 'text/plain',
    png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', gif: 'image/gif',
    svg: 'image/svg+xml', ico: 'image/x-icon', mp4: 'video/mp4', webm: 'video/webm',
    ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav', ttf: 'font/ttf', otf: 'font/otf',
    woff: 'font/woff', woff2: 'font/woff2', zip: 'application/zip'
  };

  function typeOf(p) {
    var ext = (/\.([a-z0-9]+)$/i.exec(p) || [])[1];
    return (ext && TYPES[ext.toLowerCase()]) || 'application/octet-stream';
  }

  var nativeFetch = window.fetch.bind(window);

  function wait(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

  // jsDelivr sometimes fails the first request for a file it has not cached yet.
  function fetchPiece(url, tries) {
    return nativeFetch(url, { credentials: 'omit' }).then(function (r) {
      if (!r.ok && r.status !== 404 && tries > 1) {
        return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      }
      if (!r.ok) throw new Error('[jsd] ' + url + ': HTTP ' + r.status);
      return r;
    }, function (err) {
      if (tries > 1) return wait(1500).then(function () { return fetchPiece(url, tries - 1); });
      throw err;
    });
  }

  function piecesOf(p, e) {
    return typeof e === 'number' ? [[e, p]] : e;
  }

  // One Response for a file spread over one or more pieces. The next piece
  // starts downloading while the current one is being read.
  function joined(p, e, method, onProgress) {
    var pieces = piecesOf(p, e);
    var total = 0;
    var known = true;
    pieces.forEach(function (x) { if (typeof x[2] === 'number') total += x[2]; else known = false; });
    var headers = { 'Content-Type': typeOf(gunzip[p] ? p.replace(/\.gz$/i, '') : p) };
    if (known && !gunzip[p]) headers['Content-Length'] = String(total);
    if (method === 'HEAD') {
      return Promise.resolve(new Response(null, { status: 200, headers: headers }));
    }
    function open(i) { return fetchPiece(cdnUrl(pieces[i][0], pieces[i][1]), 3); }
    var loaded = 0;
    return open(0).then(function (first) {
      var reader = first.body.getReader();
      var nextIndex = 1;
      var next = pieces.length > 1 ? open(1) : null;
      if (next) next.catch(noop);
      var body = new ReadableStream({
        pull: function (ctl) {
          return reader.read().then(function step(chunk) {
            if (!chunk.done) {
              loaded += chunk.value.byteLength;
              if (onProgress) onProgress(loaded, known ? total : 0);
              ctl.enqueue(chunk.value);
              return;
            }
            if (nextIndex >= pieces.length) { ctl.close(); return; }
            return next.then(function (r) {
              nextIndex++;
              next = nextIndex < pieces.length ? open(nextIndex) : null;
              if (next) next.catch(noop);
              reader = r.body.getReader();
              return reader.read().then(step);
            });
          });
        },
        cancel: function (why) { return reader.cancel(why).catch(noop); }
      });
      var stream = gunzip[p] ? body.pipeThrough(new DecompressionStream('gzip')) : body;
      return new Response(stream, { status: 200, statusText: 'OK', headers: headers });
    });
  }

  var blobCache = {};
  function blobUrl(p, e, onProgress) {
    if (!blobCache[p]) {
      blobCache[p] = joined(p, e, 'GET', onProgress)
        .then(function (r) { return r.blob(); })
        .then(function (b) { return URL.createObjectURL(b); });
      blobCache[p].catch(function () { delete blobCache[p]; });
    }
    return blobCache[p];
  }

  // "bytes=a-b" of a request, or null.
  function rangeOf(input, init) {
    var h = (init && init.headers) || (input && input.headers);
    if (!h) return null;
    var v = typeof h.get === 'function' ? h.get('Range') : (h.Range || h.range);
    var m = /^bytes=(\d+)-(\d*)$/.exec(String(v || '').trim());
    return m ? [Number(m[1]), m[2] ? Number(m[2]) : Infinity] : null;
  }

  // A byte range of a split file: only the pieces it covers, each with a Range
  // request of its own (a whole piece if the server ignores Range).
  function ranged(p, e, first, last) {
    var pieces = piecesOf(p, e);
    var total = 0;
    pieces.forEach(function (x) { total += x[2]; });
    last = Math.min(last, total - 1);
    if (first > last) {
      return Promise.resolve(new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } }));
    }
    var parts = [];
    var start = 0;
    pieces.forEach(function (x) {
      var end = start + x[2] - 1;
      if (end >= first && start <= last) {
        var a = Math.max(first, start) - start, b = Math.min(last, end) - start;
        var whole = a === 0 && b === x[2] - 1;
        parts.push((whole ? fetchPiece(cdnUrl(x[0], x[1]), 3)
          : nativeFetch(cdnUrl(x[0], x[1]), { credentials: 'omit', headers: { Range: 'bytes=' + a + '-' + b } }))
          .then(function (r) {
            if (r.status !== 206 && r.status !== 200) throw new Error('[jsd] ' + x[1] + ': HTTP ' + r.status);
            return r.arrayBuffer().then(function (buf) {
              return r.status === 206 ? new Uint8Array(buf) : new Uint8Array(buf, a, b - a + 1);
            });
          }));
      }
      start = end + 1;
    });
    return Promise.all(parts).then(function (chunks) {
      var out = new Uint8Array(last - first + 1);
      var at = 0;
      chunks.forEach(function (c) { out.set(c, at); at += c.length; });
      return new Response(out, { status: 206, headers: {
        'Content-Type': typeOf(p), 'Content-Length': String(out.length),
        'Content-Range': 'bytes ' + first + '-' + last + '/' + total } });
    });
  }

  /* ---- fetch ---- */
  window.fetch = function (input, init) {
    var isRequest = typeof Request !== 'undefined' && input instanceof Request;
    var url = isRequest ? input.url : String(input);
    var method = String((init && init.method) || (isRequest && input.method) || 'GET').toUpperCase();
    var p = method === 'GET' || method === 'HEAD' ? gamePath(url) : null;
    var e = lookup(p);
    if (e === undefined) return nativeFetch(input, init);
    var range = method === 'GET' && typeof e !== 'number' && !gunzip[p] ? rangeOf(input, init) : null;
    if (range) return ranged(p, e, range[0], range[1]);
    var direct = directUrl(p, e);
    if (direct) {
      var o = {};
      for (var k in init || {}) o[k] = init[k];
      if (isRequest) {
        if (!o.headers) o.headers = input.headers;
        if (!o.signal) o.signal = input.signal;
        if (!o.cache) o.cache = input.cache;
      }
      o.method = method;
      o.mode = 'cors';
      o.credentials = 'omit';
      return nativeFetch(direct, o);
    }
    return joined(p, e, method);
  };

  /* ---- XMLHttpRequest ---- */
  var XHR = XMLHttpRequest.prototype;
  var xOpen = XHR.open, xSend = XHR.send, xHeader = XHR.setRequestHeader;

  XHR.open = function (method, url) {
    var args = Array.prototype.slice.call(arguments);
    this.__jsd = null;
    var p = /^(GET|HEAD)$/i.test(method) ? gamePath(url) : null;
    var e = lookup(p);
    if (e !== undefined) {
      var direct = directUrl(p, e);
      if (direct) args[1] = direct;
      else this.__jsd = { p: p, e: e, args: args, headers: [] };
    }
    return xOpen.apply(this, args);
  };

  XHR.setRequestHeader = function (name, value) {
    if (this.__jsd) this.__jsd.headers.push([name, value]);
    return xHeader.apply(this, arguments);
  };

  XHR.send = function (body) {
    var job = this.__jsd;
    if (!job) return xSend.apply(this, arguments);
    this.__jsd = null;
    var xhr = this;
    var fire = function (type, loaded, total) {
      try {
        xhr.dispatchEvent(new ProgressEvent(type, { lengthComputable: total > 0, loaded: loaded || 0, total: total || 0 }));
      } catch (e) {}
    };
    fire('loadstart', 0, 0);
    blobUrl(job.p, job.e, function (loaded, total) { fire('progress', loaded, total); }).then(function (u) {
      var args = job.args.slice();
      args[1] = u;
      args[2] = true;
      xOpen.apply(xhr, args);
      job.headers.forEach(function (h) { try { xHeader.call(xhr, h[0], h[1]); } catch (e) {} });
      xSend.call(xhr, body);
    }, function (err) {
      console.error(err);
      fire('error', 0, 0);
      fire('loadend', 0, 0);
    });
  };

  /* ---- src properties set from script ---- */
  function mapUrl(value, apply) {
    var p = gamePath(value);
    var e = lookup(p);
    if (e === undefined) return apply(value);
    var direct = directUrl(p, e);
    if (direct) return apply(direct);
    blobUrl(p, e).then(apply, function (err) { console.error(err); apply(value); });
  }

  function hookSrc(proto) {
    var d = proto && Object.getOwnPropertyDescriptor(proto, 'src');
    if (!d || !d.set) return;
    Object.defineProperty(proto, 'src', {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (v) {
        var el = this;
        mapUrl(v, function (u) { d.set.call(el, u); });
      }
    });
  }

  [window.HTMLMediaElement, window.HTMLSourceElement, window.HTMLScriptElement, window.HTMLImageElement]
    .forEach(function (C) { if (C) hookSrc(C.prototype); });

  var setAttr = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    if (String(name).toLowerCase() === 'src' &&
        (this instanceof HTMLMediaElement || this instanceof HTMLSourceElement ||
         this instanceof HTMLScriptElement || this instanceof HTMLImageElement)) {
      this.src = value;
      return;
    }
    return setAttr.apply(this, arguments);
  };

  /* ---- workers: a worker script on another origin has to start from a blob ---- */
  if (window.Worker) {
    var NativeWorker = window.Worker;
    var Bridged = function (url, options) {
      var p = gamePath(url);
      if (p === null) return new NativeWorker(url, options);
      var e = lookup(p);
      var target = (e !== undefined && directUrl(p, e)) || absolute(url);
      var code = options && options.type === 'module'
        ? 'import ' + JSON.stringify(target) + ';'
        : 'importScripts(' + JSON.stringify(target) + ');';
      return new NativeWorker(URL.createObjectURL(new Blob([code], { type: 'text/javascript' })), options);
    };
    Bridged.prototype = NativeWorker.prototype;
    window.Worker = Bridged;
  }

  /* ---- page navigation ---- */
  // The page itself lives on the host site, not on jsDelivr (which serves HTML
  // as plain text), so a link to another page of the game has to be loaded by
  // the bridge. The site provides __jsdOpen for that; on its own the bridge
  // rewrites the current document.
  var current = window.__jsdPage || absolute('index.html');

  function withBase(html, pageUrl) {
    var tag = '<base href="' + pageUrl.replace(/[^\/]*$/, '').replace(/"/g, '&quot;') + '">';
    return /<head[^>]*>/i.test(html) ? html.replace(/<head[^>]*>/i, function (m) { return m + tag; }) : tag + html;
  }

  // Any URL of a game page -> the same page on the home commit.
  function pageUrl(url) {
    var p = gamePath(url);
    var u = new URL(absolute(url));
    return PREFIX + HOME + '/' + encodePath(p) + u.search + u.hash;
  }

  function openPage(url) {
    url = pageUrl(url);
    var host = null;
    try { host = window.parent !== window && window.parent.__jsdOpen; } catch (e) {}
    if (typeof host === 'function') { host(window, url); return; }
    var u = new URL(url);
    var page = u.href.replace(/[?#].*$/, '');
    window.fetch(page).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.text();
    }).then(function (html) {
      try {
        history.replaceState(null, '', new URL(u.search + u.hash, location.href).href);
      } catch (e) {}
      window.__jsdPage = url;
      current = url;
      document.open();
      document.write(withBase(html, page));
      document.close();
    }).catch(function (err) { console.error('[jsd] could not open ' + url, err); });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target && ev.target.closest && ev.target.closest('a[href]');
    if (!a || ev.defaultPrevented || ev.button !== 0 || ev.ctrlKey || ev.metaKey || ev.shiftKey) return;
    if (a.target && a.target !== '_self') return;
    if (a.hasAttribute('download')) return;
    var raw = a.getAttribute('href');
    if (raw.charAt(0) === '#') {
      // With <base> pointing elsewhere, "#x" would leave the page.
      ev.preventDefault();
      location.hash = raw;
      return;
    }
    if (gamePath(a.href) === null) return;
    ev.preventDefault();
    openPage(a.href);
  }, true);

  if (window.navigation && window.navigation.addEventListener) {
    window.navigation.addEventListener('navigate', function (ev) {
      if (!ev.cancelable || ev.defaultPrevented || ev.hashChange || ev.downloadRequest) return;
      if (ev.navigationType === 'traverse') return;
      if (ev.destination && ev.destination.sameDocument) return;
      if (ev.navigationType === 'reload') {
        ev.preventDefault();
        openPage(current);
        return;
      }
      var url = ev.destination && ev.destination.url;
      if (!url || gamePath(url) === null) return;
      ev.preventDefault();
      openPage(url);
    });
  }

  window.__jsdBridge = {
    prefix: PREFIX,
    home: HOME,
    path: gamePath,
    url: function (u) {
      var p = gamePath(u), e = lookup(p);
      return e === undefined ? u : directUrl(p, e);
    },
    open: openPage
  };
})();
