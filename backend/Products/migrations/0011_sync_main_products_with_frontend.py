"""운영 DB 상품 번호를 프론트(frontend/src/component/Home/Home.jsx의 PRODUCTS) 번호와 맞춘다.

프론트는 장바구니 담기·상세 조회·조회수를 자기 상품 번호(id) 그대로 서버에 보내는데, 운영 DB는
초기 시드 14개 이후 추가된 상품이 등록된 적이 없어(로컬 DB에만 있었음) 번호가 어긋나 있었다.
  - 우드 의자 등 4개: 운영 11~14번 ↔ 프론트 31~34번 → 장바구니 담기 404
  - 발매트·수건 등 11개: 운영에 없음 → 404, 그중 18~22번은 폐지된 한국관 상품과 번호가 겹쳐
    상세페이지에 엉뚱한 상품(화병 등) 정보가 덮어써짐

모든 단계는 "그 번호의 상품 이름이 정확히 예상과 같을 때만" 실행한다 — 번호 구성이 다른 로컬 DB
(11~15번이 거울·침구 등)에서는 아무것도 바꾸지 않고, 다시 실행해도 안전하다(이미 된 단계는 건너뜀).
되돌리기(reverse)는 지원하지 않는다 — 운영 반영 전 EC2에서 관련 테이블을 백업해 둠.
"""
from django.db import migrations

# 운영 11~14번 → 프론트 번호 31~34번 (같은 상품, 번호만 다름)
MOVES = [
    (11, 31, '우드 의자'),
    (12, 32, '유럽풍 피서지 의자'),
    (13, 33, '북유럽 침대'),
    (14, 34, '북유럽풍 파스텔 문양 침대'),
]

# 한국관(2026-09 폐지) 상품 — 프론트 18~22번 자리를 비우기 위해 삭제한다.
KOREAN_HALL_IDS = range(16, 23)

# 운영에 없던 상품 — 로컬 DB 값(가격·설명·카테고리) 그대로. colors가 있는 상품은 프론트 colors[].value와
# 같은 값으로 색상 옵션을 만든다(HomeProductDetail.jsx가 option_value로 옵션 id를 찾는다).
NEW_PRODUCTS = [{'id': 18,
  'name': '스프라이트 발매트 A타입',
  'brand': '집다움',
  'category_id': 7,
  'base_price': 29760,
  'original_price': 32000,
  'description': '아이보리 바탕에 브라운 톤 스트라이프를 촘촘히 짜 넣은 극세사 발매트입니다. 미끄럼 방지 네이비 바인딩으로 마감해 욕실 입구나 세면대 앞에 깔아도 안정감 있게 '
                 '자리를 지킵니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1533090161767-e6ffed986c88?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': []},
 {'id': 19,
  'name': '스프라이트 발매트 B타입',
  'brand': '집다움',
  'category_id': 7,
  'base_price': 24640,
  'original_price': 32000,
  'description': '아이보리 바탕에 네이비 스트라이프를 더한 극세사 발매트입니다. 짙은 컬러가 화이트·그레이 톤 욕실과 산뜻하게 어우러지고, 두툼한 파일감이 물기를 빠르게 '
                 '흡수합니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': []},
 {'id': 20,
  'name': '두께감 세면 수건 A타입',
  'brand': '집다움',
  'category_id': 7,
  'base_price': 12460,
  'original_price': 14000,
  'description': '레드와 블루가 교차하는 헤링본 스트라이프 세면 수건입니다. 두께감 있는 순면 파일이 물기를 넉넉히 흡수하면서도 가볍게 말라 매일 쓰기 좋습니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1567016432779-094069958ea5?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': []},
 {'id': 21,
  'name': '두께감 세면 수건 B타입',
  'brand': '집다움',
  'category_id': 7,
  'base_price': 10220,
  'original_price': 14000,
  'description': '틸과 머스터드가 어우러진 헤링본 스트라이프 세면 수건입니다. 색을 맞춰 욕실 소품을 꾸미기 좋고, 도톰한 파일감이 산뜻한 사용감을 줍니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': []},
 {'id': 22,
  'name': '와플 문양 수건',
  'brand': '집다움',
  'category_id': 7,
  'base_price': 12960,
  'original_price': 16000,
  'description': '베이지 톤 와플 문양으로 짠 순면 수건입니다. 도톰하게 짜인 조직이 통기성이 좋아 잘 마르고, 은은한 컬러로 어떤 욕실에도 무난히 어울립니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': []},
 {'id': 23,
  'name': '부드러운 털 실내화',
  'brand': '집다움',
  'category_id': 7,
  'base_price': 14720,
  'original_price': 16000,
  'description': '부드러운 극세사로 안팎을 감싼 슬리퍼형 실내화입니다. 두툼한 안창이 발끝을 포근하게 받쳐주고, 컬러별로 각기 다른 무드를 더해줍니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': ['그레이', '그린', '브라운', '네이비']},
 {'id': 27,
  'name': '물이 잘 빠지는 욕실화',
  'brand': '집다움',
  'category_id': 7,
  'base_price': 7400,
  'original_price': 10000,
  'description': '배수 슬릿을 낸 쿠션 소재 욕실화입니다. 도톰한 EVA 밑창이 푹신하게 발을 받쳐주고, 미끄럼을 줄여주는 표면 처리로 젖은 바닥에서도 안심하고 신을 수 있습니다. '
                 '레드 컬러가 욕실에 산뜻한 포인트를 더합니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': ['레드', '블랙', '블루', '화이트']},
 {'id': 35,
  'name': '다크 브라운 고급 소파',
  'brand': '집다움',
  'category_id': 1,
  'base_price': 738700,
  'original_price': 890000,
  'description': '굵은 니트 원단으로 감싼 모듈형 2인 소파입니다. 낮고 넉넉한 좌면과 두툼한 팔걸이가 안정감 있게 몸을 받쳐주고, 짙은 차콜 브라운 톤이 공간에 차분한 무게감을 '
                 '더합니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': []},
 {'id': 36,
  'name': '버섯 무드등',
  'brand': '집다움',
  'category_id': 5,
  'base_price': 33930,
  'original_price': 39000,
  'description': '동그란 버섯 모양 갓 아래로 은은한 불빛이 퍼지는 미니 무드등입니다. 협탁이나 콘솔 위에 올려두기 좋은 크기로, 컬러별로 각기 다른 무드를 더해줍니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1550581190-9c1c48d21d6c?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': ['그린', '네이비', '오렌지']},
 {'id': 37,
  'name': '와이드 리베로 욕실화',
  'brand': '집다움',
  'category_id': 7,
  'base_price': 10650,
  'original_price': 15000,
  'description': '발등을 넉넉히 감싸는 폭 넓은 밴드형 욕실화입니다. 배수 슬릿을 낸 EVA 밑창이 물기를 빠르게 흘려보내고, 두 가지 컬러가 만나는 배색이 포인트를 더합니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': ['레드', '블루']},
 {'id': 38,
  'name': '필로우 쿠션 욕실화',
  'brand': '집다움',
  'category_id': 7,
  'base_price': 16920,
  'original_price': 18000,
  'description': '구름 위를 걷는 듯한 도톰한 쿠셔닝의 슬라이드형 욕실화입니다. 미끄럼을 줄여주는 밑창 처리로 젖은 바닥에서도 안심하고 신을 수 있습니다.',
  'thumbnail_url': 'https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=500&h=620&fit=crop&auto=format',
  'same_day_shipping': False,
  'colors': ['블랙', '화이트']}]

STOCK_PER_OPTION = 50  # 기존 운영 상품 옵션과 같은 기본 재고

# 상품을 참조하는 테이블(모델 이름, 앱) — 번호를 옮길 때 같이 옮긴다.
PRODUCT_REFERENCES = [
    ('Products', 'ProductOption'), ('Products', 'Review'), ('Products', 'Wishlist'),
    ('Products', 'RecentlyViewed'), ('Orders', 'Cart'), ('Orders', 'OrderItem'),
]


def add_options(ProductOption, product_id, colors):
    if colors:
        for color in colors:
            ProductOption.objects.create(product_id=product_id, option_name='색상', option_value=color,
                                         extra_price=0, stock_count=STOCK_PER_OPTION)
    else:
        ProductOption.objects.create(product_id=product_id, option_name='기본', option_value='기본형',
                                     extra_price=0, stock_count=STOCK_PER_OPTION)


def sync_products(apps, schema_editor):
    Product = apps.get_model('Products', 'Product')
    Category = apps.get_model('Products', 'Category')
    ProductOption = apps.get_model('Products', 'ProductOption')
    OrderItem = apps.get_model('Orders', 'OrderItem')

    # 1) 번호 옮기기: 새 번호로 똑같이 만들고 → 참조(옵션·리뷰·장바구니·주문 등)를 옮기고 → 옛 행 삭제
    for old_id, new_id, name in MOVES:
        old = Product.objects.filter(id=old_id, name=name).first()
        if old is None or Product.objects.filter(id=new_id).exists():
            continue
        fields = {f.attname: getattr(old, f.attname) for f in Product._meta.concrete_fields if f.attname != 'id'}
        Product.objects.create(id=new_id, **fields)
        Product.objects.filter(id=new_id).update(created_at=old.created_at)  # auto_now_add가 덮어쓴 등록일 복원
        for app_label, model_name in PRODUCT_REFERENCES:
            apps.get_model(app_label, model_name).objects.filter(product_id=old_id).update(product_id=new_id)
        old.delete()

    # 2) 폐지된 한국관 상품 삭제 — 주문 이력이 있는 상품은 이력 보존을 위해 남긴다(그 번호의 신규 등록은 건너뜀)
    (Product.objects
        .filter(id__in=KOREAN_HALL_IDS, collection='korean_hall')
        .exclude(id__in=OrderItem.objects.values('product_id'))
        .delete())

    # 3) 누락 상품 등록 (이미 같은 이름으로 있으면 옵션만 없을 때 채운다 — 로컬 DB용)
    #    카테고리가 없는 빈 DB(새 PC 초기 세팅, 테스트 DB)에선 등록할 수 없으니 건너뛴다.
    category_ids = set(Category.objects.values_list('id', flat=True))
    for data in NEW_PRODUCTS:
        data = dict(data)
        colors = data.pop('colors')
        existing = Product.objects.filter(id=data['id']).first()
        if existing is None and data['category_id'] in category_ids:
            Product.objects.create(collection='main', **data)
            add_options(ProductOption, data['id'], colors)
        elif (existing is not None and existing.name.startswith(data['name']) and existing.collection == 'main'
              and not ProductOption.objects.filter(product_id=data['id']).exists()):
            add_options(ProductOption, data['id'], colors)


class Migration(migrations.Migration):

    dependencies = [
        ('Products', '0010_product_view_count'),
        ('Orders', '0007_alter_order_carrier_alter_order_tracking_number'),
    ]

    operations = [
        migrations.RunPython(sync_products, migrations.RunPython.noop),
    ]
